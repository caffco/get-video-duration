import type { Readable } from "node:stream";
import { makeTokenizer } from "@tokenizer/http";
import {
	type IAudioMetadata,
	parseFile,
	parseFromTokenizer,
	parseStream,
	parseWebStream,
	TrackType,
} from "music-metadata";

const options = { duration: true, skipCovers: true };

const isReadable = (input: unknown): input is Readable =>
	typeof (input as Readable)?.pipe === "function";

// Without range requests, the response is parsed as a stream from the start
const parseUrlAsStream = async (url: string): Promise<IAudioMetadata> => {
	const response = await fetch(url);
	if (!response.ok || !response.body) {
		throw new Error(`Failed to fetch ${url}: HTTP ${response.status}`);
	}
	const size = Number(response.headers.get("content-length"));
	return parseWebStream(
		response.body,
		{
			mimeType: response.headers.get("content-type") ?? undefined,
			size: size > 0 ? size : undefined,
		},
		options,
	);
};

// HTTP range requests (RFC 7233) download only the parts of the file which
// are read, also when the metadata is at the end of the file
const parseUrl = async (url: string): Promise<IAudioMetadata> => {
	let tokenizer: Awaited<ReturnType<typeof makeTokenizer>>;
	try {
		tokenizer = await makeTokenizer(url);
	} catch {
		return parseUrlAsStream(url);
	}
	try {
		return await parseFromTokenizer(tokenizer, options);
	} finally {
		await tokenizer.close();
	}
};

const parse = (input: string | Readable): Promise<IAudioMetadata> => {
	if (typeof input === "string") {
		return /^https?:\/\//i.test(input)
			? parseUrl(input)
			: parseFile(input, options);
	}

	if (isReadable(input)) {
		return parseStream(input, undefined, options);
	}

	throw new Error("Given input was neither a string nor a Stream");
};

/**
 * Returns a promise that will be resolved with the duration of given video in
 * seconds.
 *
 * @param input Stream or URL or path to file.
 * @param [_ffprobePath] Deprecated and ignored: `ffprobe` is no longer used.
 *
 * @return Promise that will be resolved with given video duration in
 * seconds.
 */
const getVideoDurationInSeconds = async (
	input: string | Readable,
	_ffprobePath?: string,
): Promise<number> => {
	const { format } = await parse(input);
	// The first video track, or else the duration of the file
	const duration =
		format.trackInfo.find(({ type }) => type === TrackType.video)?.duration ??
		format.duration;
	if (duration === undefined) throw new Error("No duration found!");
	return duration;
};

export default getVideoDurationInSeconds;
export { getVideoDurationInSeconds };
