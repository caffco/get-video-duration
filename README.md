# get-video-duration

[![NPM version][npm-image]][npm-url]
![Build Status](https://github.com/caffco/get-video-duration/workflows/test/badge.svg)
[![Maintainability](https://api.codeclimate.com/v1/badges/d66b9477ad4f7a14b5c9/maintainability)](https://codeclimate.com/github/caffco/get-video-duration/maintainability)
[![Test Coverage](https://codecov.io/gh/caffco/get-video-duration/graph/badge.svg?token=KJKfI5gVoC)](https://codecov.io/gh/caffco/get-video-duration)
[![License][license-image]][license-url]
[![NPM bundle size (minified)][bundle-size-image]][bundle-size-url]
[![Downloads][downloads-image]][downloads-url]

Get the duration of video files/streams with [music-metadata](https://github.com/Borewit/music-metadata).

# Supported platforms

Requires [Node.js ≥ 22](https://nodejs.org/en/about/previous-releases).
No `ffprobe` binary is needed.
The package uses ES modules (`"type": "module"`), and it also has a CommonJS entry point.
TypeScript declarations are available for the two module formats.
For browsers, use [get-audio-duration](https://github.com/caffco/get-audio-duration) with `{ durationSource: 'video' }`.

# Install

```bash
$ npm install --save get-video-duration
```

# Usage

## ESM

```js
import { getVideoDurationInSeconds } from "get-video-duration";
import { createReadStream } from "node:fs";

// From a local path...
getVideoDurationInSeconds("video.mov").then((duration) => {
	console.log(duration);
});

// From a URL...
getVideoDurationInSeconds(
	"http://clips.vorwaerts-gmbh.de/big_buck_bunny.mp4",
).then((duration) => {
	console.log(duration);
});

// From a readable stream...

const stream = createReadStream("video.mov");

getVideoDurationInSeconds(stream).then((duration) => {
	console.log(duration);
});
```

## CommonJS

```js
const { getVideoDurationInSeconds } = require("get-video-duration");

getVideoDurationInSeconds("video.mov").then((duration) => {
	console.log(duration);
});
```

The two module formats also export `getVideoDurationInSeconds` as the default export.
In CommonJS, use `require('get-video-duration').default`.
The CommonJS entry point loads the ES module implementation, and the function always returns a promise.

The duration is that of the first video track, or else of the file.
A URL is read with HTTP range requests ([RFC 7233](https://datatracker.ietf.org/doc/html/rfc7233)), so only the parts of the file holding the metadata are downloaded, also when these are at the end of the file.
If the server does not accept range requests, the file is read as a stream from the start.
The former second argument, the path to `ffprobe`, is ignored.

# License

MIT. Based on [get-video-dimensions](https://github.com/mgmtio/get-video-dimensions).

[npm-image]: https://img.shields.io/npm/v/get-video-duration.svg
[npm-url]: https://npmjs.org/package/get-video-duration
[bundle-size-image]: https://img.shields.io/bundlephobia/min/get-video-duration.svg
[bundle-size-url]: https://bundlephobia.com/package/get-video-duration
[license-image]: http://img.shields.io/npm/l/get-video-duration.svg
[license-url]: LICENSE
[downloads-image]: http://img.shields.io/npm/dm/get-video-duration.svg
[downloads-url]: https://www.npmcharts.com/compare/get-video-duration,get-audio-duration?start=365&interval=7
