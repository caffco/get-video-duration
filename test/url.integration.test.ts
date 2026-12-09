import { readFile } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import getDuration from "../src/index.js";

const fixtureUrl = new URL("fixtures/video.mp4", import.meta.url);
const expectedVideoDuration = 5;
const expectedVideoDurationThreshold = 1;

interface LoggedRequest {
	method?: string;
	range?: string;
	status: number;
}

interface TestServer {
	url: string;
	requests: LoggedRequest[];
}

let server: Server | undefined;

/**
 * Serve the given content from a local HTTP server
 * @param content File served
 * @param acceptRanges Set to implement range requests (RFC 7233)
 */
const serve = async (
	content: Uint8Array,
	acceptRanges: boolean,
): Promise<TestServer> => {
	const requests: LoggedRequest[] = [];
	server = createServer((req, res) => {
		const range = /^bytes=(\d+)-(\d+)$/.exec(req.headers.range ?? "");
		let body = content;
		res.setHeader("Content-Type", "video/mp4");
		if (acceptRanges) {
			res.setHeader("Accept-Ranges", "bytes");
			if (range) {
				const start = Number(range[1]);
				const end = Math.min(Number(range[2]), content.length - 1);
				body = content.subarray(start, end + 1);
				res.statusCode = 206;
				res.setHeader(
					"Content-Range",
					`bytes ${start}-${end}/${content.length}`,
				);
			}
		}
		res.setHeader("Content-Length", body.length);
		requests.push({
			method: req.method,
			range: req.headers.range,
			status: res.statusCode,
		});
		res.end(req.method === "HEAD" ? undefined : body);
	});
	const listening = server;
	await new Promise<void>((resolve) =>
		listening.listen(0, "127.0.0.1", resolve),
	);
	const { port } = listening.address() as AddressInfo;
	return { url: `http://127.0.0.1:${port}/video.mp4`, requests };
};

/**
 * @param file MP4 file
 * @param type Type of the top level atom
 * @return The atom, including its header
 */
const getAtom = (file: Buffer, type: string): Buffer => {
	for (let offset = 0; offset < file.length; ) {
		const size = file.readUInt32BE(offset);
		if (file.toString("latin1", offset + 4, offset + 8) === type) {
			return file.subarray(offset, offset + size);
		}
		offset += size;
	}
	throw new Error(`Atom ${type} not found`);
};

afterEach(async () => {
	const closing = server;
	server = undefined;
	if (closing) {
		await new Promise((resolve) => closing.close(resolve));
	}
});

describe("When using a URL", () => {
	describe("on a server accepting range requests", () => {
		it("Should read the video with range requests", async () => {
			const { url, requests } = await serve(await readFile(fixtureUrl), true);

			await expect(getDuration(url)).resolves.toBeCloseTo(
				expectedVideoDuration,
				expectedVideoDurationThreshold,
			);
			const gets = requests.filter(({ method }) => method === "GET");
			expect(gets.length).toBeGreaterThan(0);
			for (const { range, status } of gets) {
				expect(range).toMatch(/^bytes=\d+-\d+$/);
				expect(status).toBe(206);
			}
		});

		it("Should download only the metadata at the end of a large file", async () => {
			// As written by a recorder: 16 MiB of media data, followed by the metadata
			const video = await readFile(fixtureUrl);
			const mediaSize = 16 * 1024 * 1024;
			const mediaHeader = Buffer.alloc(8);
			mediaHeader.writeUInt32BE(mediaSize + mediaHeader.length);
			mediaHeader.write("mdat", 4, "latin1");
			const content = Buffer.concat([
				getAtom(video, "ftyp"),
				mediaHeader,
				Buffer.alloc(mediaSize),
				getAtom(video, "moov"),
			]);
			const { url, requests } = await serve(content, true);

			await expect(getDuration(url)).resolves.toBeCloseTo(
				expectedVideoDuration,
				expectedVideoDurationThreshold,
			);
			const downloaded = requests
				.filter(({ method }) => method === "GET")
				.map(({ range }) => /^bytes=(\d+)-(\d+)$/.exec(range ?? ""))
				.reduce(
					(sum, match) => sum + Number(match?.[2]) - Number(match?.[1]) + 1,
					0,
				);
			expect(downloaded).toBeLessThan(64 * 1024);
		});

		it("Should throw an error if not a video", async () => {
			const { url } = await serve(
				new TextEncoder().encode("not a video"),
				true,
			);

			await expect(getDuration(url)).rejects.toThrow();
		});
	});

	describe("on a server without range requests", () => {
		it("Should read the video as a stream", async () => {
			const { url, requests } = await serve(await readFile(fixtureUrl), false);

			await expect(getDuration(url)).resolves.toBeCloseTo(
				expectedVideoDuration,
				expectedVideoDurationThreshold,
			);
			const last = requests.at(-1);
			expect(last?.method).toBe("GET");
			expect(last?.range).toBeUndefined();
			expect(last?.status).toBe(200);
		});

		it("Should throw an error if not a video", async () => {
			const { url } = await serve(
				new TextEncoder().encode("not a video"),
				false,
			);

			await expect(getDuration(url)).rejects.toThrow();
		});
	});

	it("Should report the HTTP status of a missing file", async () => {
		server = createServer((_req, res) => {
			res.statusCode = 404;
			res.end();
		});
		const listening = server;
		await new Promise<void>((resolve) =>
			listening.listen(0, "127.0.0.1", resolve),
		);
		const { port } = listening.address() as AddressInfo;

		await expect(
			getDuration(`http://127.0.0.1:${port}/missing.mp4`),
		).rejects.toThrow("HTTP 404");
	});
});
