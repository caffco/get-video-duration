import { createReadStream, createWriteStream } from "node:fs";
import { get as getHTTP } from "node:https";
import { fileURLToPath } from "node:url";
import { file as tmpFile } from "tmp";
import { describe, expect, it } from "vitest";

const testVideoURL =
	"https://raw.githubusercontent.com/caffco/get-video-duration/4904d16a9c8d52dab95fcad2e97c208d04ecae0d/test/fixtures/video.mp4";
const testTextURL =
	"https://github.com/caffco/get-video-duration/blob/master/LICENSE";
const expectedVideoDuration = 5;
const expectedVideoDurationThreshold = 1;

import getDuration, { getVideoDurationInSeconds } from "../src/index.js";

const fixturePath = fileURLToPath(
	new URL("fixtures/video.mp4", import.meta.url),
);
// WebM written to a pipe by FFmpeg: no duration in the header, 75 frames at 25 fps
const webmWithoutDurationPath = fileURLToPath(
	new URL("fixtures/piped.webm", import.meta.url),
);
const expectedWebmDuration = 3;
const thisFilePath = fileURLToPath(import.meta.url);

const getNewTemporalFilePath = (
	options?: TemporalFileOptions,
): Promise<string> => {
	const postfix = options?.includingSpaces ? " with spaces" : "";

	return new Promise((resolve, reject) => {
		tmpFile({ postfix }, (err, path) => {
			if (err) return reject(err);
			return resolve(path);
		});
	});
};

const downloadURLToPath = (
	urlToDownload: string,
	pathToBeWritten: string,
): Promise<string> => {
	return new Promise((resolve, reject) => {
		getHTTP(urlToDownload, (res) => {
			const writeStream = createWriteStream(pathToBeWritten);
			// Resolve on the write stream's "finish" event (all bytes flushed and
			// closed on disk), not on the response's "end" event (bytes received
			// from the network but possibly still buffered), so the parser never reads
			// a partially written file.
			writeStream.on("finish", () => {
				resolve(pathToBeWritten);
			});
			writeStream.on("error", (err) => {
				reject(err);
			});
			res.on("error", (err) => {
				reject(err);
			});
			res.pipe(writeStream);
		}).on("error", (err) => {
			reject(err);
		});
	});
};

const downloadFileToTemporalFile = async (
	urlToDownload: string,
	options?: TemporalFileOptions,
): Promise<string> => {
	const temporalFilePath = await getNewTemporalFilePath(options);
	await downloadURLToPath(urlToDownload, temporalFilePath);
	return temporalFilePath;
};

describe("get-video-duration", () => {
	it("Should export function under named export, too", () => {
		expect(getDuration).toBe(getVideoDurationInSeconds);
	});

	describe.concurrent("When using a readable stream", () => {
		it.concurrent("Should return proper duration", async () => {
			const temporalFilePath = await downloadFileToTemporalFile(testVideoURL);
			const inputFileReadStream = createReadStream(temporalFilePath);
			const duration = await getDuration(inputFileReadStream);
			expect(duration).toBeCloseTo(
				expectedVideoDuration,
				expectedVideoDurationThreshold,
			);
		}, 60_000);

		it("Should throw an error if not a video stream", async () => {
			const inputFileReadStream = createReadStream(thisFilePath);
			const durationPromise = getDuration(inputFileReadStream);
			await expect(durationPromise).rejects.toThrow();
		});
	});

	describe.concurrent("When using a file path", () => {
		it.concurrent("Should return proper duration", async () => {
			const temporalFilePath = await downloadFileToTemporalFile(testVideoURL);
			const duration = await getDuration(temporalFilePath);
			expect(duration).toBeCloseTo(
				expectedVideoDuration,
				expectedVideoDurationThreshold,
			);
		}, 60_000);

		it.concurrent("Should work with spaces in paths", async () => {
			const temporalFilePath = await downloadFileToTemporalFile(testVideoURL, {
				includingSpaces: true,
			});
			const duration = await getDuration(temporalFilePath);
			expect(duration).toBeCloseTo(
				expectedVideoDuration,
				expectedVideoDurationThreshold,
			);
		}, 60_000);

		it("Should throw an error if not a video file", async () => {
			const durationPromise = getDuration(thisFilePath);
			await expect(durationPromise).rejects.toThrow();
		});
	});

	describe.concurrent("When using a URL", () => {
		it.concurrent("Should return proper duration", async () => {
			const duration = await getDuration(testVideoURL);
			expect(duration).toBeCloseTo(
				expectedVideoDuration,
				expectedVideoDurationThreshold,
			);
		}, 60_000);

		it("Should throw an error if not a video URL", async () => {
			const durationPromise = getDuration(testTextURL);
			await expect(durationPromise).rejects.toThrow();
		});
	});

	describe("When the WebM header has no duration", () => {
		it("Should return the duration of a file path", async () => {
			const duration = await getDuration(webmWithoutDurationPath);
			expect(duration).toBeCloseTo(expectedWebmDuration, 2);
		});

		it("Should return the duration of a readable stream", async () => {
			const duration = await getDuration(
				createReadStream(webmWithoutDurationPath),
			);
			expect(duration).toBeCloseTo(expectedWebmDuration, 2);
		});
	});

	describe("When passing the deprecated ffprobe path", () => {
		it("Should ignore it", async () => {
			const duration = await getDuration(fixturePath, "/path/to/ffprobe");
			expect(duration).toBeCloseTo(
				expectedVideoDuration,
				expectedVideoDurationThreshold,
			);
		});
	});

	describe("When passing a wrong-type parameter", () => {
		it("Should throw an error", async () => {
			const durationPromise = getDuration(0 as unknown as string);
			await expect(durationPromise).rejects.toThrow();
		});
	});
});

interface TemporalFileOptions {
	includingSpaces: boolean;
}
