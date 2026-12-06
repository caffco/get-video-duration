import { Readable } from "node:stream";
import { beforeEach, describe, expect, it, vi } from "vitest";
import getDuration, { getVideoDurationInSeconds } from "../src/index.cjs";
import getEsmDuration from "../src/index.js";

vi.mock("../src/index.js", () => ({ default: vi.fn() }));

beforeEach(() => {
	vi.mocked(getEsmDuration).mockReset().mockResolvedValue(7);
});

it("exposes the same CommonJS function as the default and named exports", () => {
	expect(getDuration).toBe(getVideoDurationInSeconds);
});

describe.each`
	fn                           | description
	${getDuration}               | ${"default export"}
	${getVideoDurationInSeconds} | ${"named export"}
`("CommonJS $description", ({ fn }) => {
	it("forwards a path and returns an async duration", async () => {
		const result = fn("video.mp4");

		expect(result).toBeInstanceOf(Promise);
		await expect(result).resolves.toBe(7);
		expect(getEsmDuration).toHaveBeenCalledExactlyOnceWith(
			"video.mp4",
			undefined,
		);
	});

	it("forwards a stream and the deprecated ffprobe path unchanged", async () => {
		const input = Readable.from([]);

		await expect(fn(input, "/path/to/ffprobe")).resolves.toBe(7);
		expect(getEsmDuration).toHaveBeenCalledExactlyOnceWith(
			input,
			"/path/to/ffprobe",
		);
		expect(vi.mocked(getEsmDuration).mock.calls[0][0]).toBe(input);
	});

	it("propagates ESM implementation errors unchanged", async () => {
		const error = new Error("No duration found!");
		vi.mocked(getEsmDuration).mockRejectedValueOnce(error);

		await expect(fn("file")).rejects.toBe(error);
	});
});
