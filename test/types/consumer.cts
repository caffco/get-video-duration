import { createReadStream } from "node:fs";
import getDuration, { getVideoDurationInSeconds } from "get-video-duration";

const duration: Promise<number> = getDuration("video.mp4");
const urlDuration: Promise<number> = getVideoDurationInSeconds(
	"https://example.com/video.mp4",
);
const streamDuration: Promise<number> = getVideoDurationInSeconds(
	createReadStream("video.mp4"),
);
// The deprecated ffprobe path is still accepted.
const legacyDuration: Promise<number> = getDuration("video.mp4", "ffprobe");

void duration;
void urlDuration;
void streamDuration;
void legacyDuration;

// @ts-expect-error Only file paths, URLs and readable streams are supported.
getVideoDurationInSeconds(123);

// CommonJS import assignments also resolve the compatibility declarations.
import commonjs = require("get-video-duration");

const requiredDuration: Promise<number> =
	commonjs.getVideoDurationInSeconds("video.mp4");
const requiredDefaultDuration: Promise<number> = commonjs.default(
	createReadStream("video.mp4"),
	"ffprobe",
);

void requiredDuration;
void requiredDefaultDuration;

// @ts-expect-error The compatibility entry has the same input constraints.
commonjs.default(123);
