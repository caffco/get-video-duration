import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createReadStream, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import esmDefault, {
	getVideoDurationInSeconds as esmNamed,
} from "get-video-duration";

const require = createRequire(import.meta.url);
const commonjs = require("get-video-duration");

const sample = fileURLToPath(new URL("fixtures/video.mp4", import.meta.url));
const expectedDuration = 5;

const assertDuration = (duration) => {
	assert.ok(
		Math.abs(duration - expectedDuration) < 0.1,
		`Expected approximately ${expectedDuration}s, received ${duration}s`,
	);
};

for (const {
	format,
	defaultExport,
	namedExport,
	entryPoint,
	fileName,
	nativeImport,
} of [
	{
		format: "ESM",
		defaultExport: esmDefault,
		namedExport: esmNamed,
		entryPoint: fileURLToPath(import.meta.resolve("get-video-duration")),
		fileName: "index.js",
		nativeImport: /from ['"]music-metadata['"]/,
	},
	{
		format: "CommonJS",
		defaultExport: commonjs.default,
		namedExport: commonjs.getVideoDurationInSeconds,
		entryPoint: require.resolve("get-video-duration"),
		fileName: "index.cjs",
		nativeImport: /import\(['"]\.\/index\.js['"]\)/,
	},
]) {
	describe(`published ${format} entry point`, () => {
		it("resolves to the correct build", () => {
			assert.equal(
				entryPoint,
				fileURLToPath(new URL(`../dist/${fileName}`, import.meta.url)),
			);
		});

		it("exposes matching default and named exports", () => {
			assert.equal(typeof namedExport, "function");
			assert.equal(defaultExport, namedExport);
		});

		it("keeps native imports for the ESM implementation", () => {
			const source = readFileSync(entryPoint, "utf8");
			assert.match(source, nativeImport);
			assert.doesNotMatch(source, /require\(['"]music-metadata['"]\)/);
		});

		for (const [exportName, getDuration] of [
			["default", defaultExport],
			["named", namedExport],
		]) {
			it(`parses a path via the ${exportName} export`, async () => {
				assertDuration(await getDuration(sample));
			});

			it(`parses a readable stream via the ${exportName} export`, async () => {
				assertDuration(await getDuration(createReadStream(sample)));
			});

			it(`rejects non-video input via the ${exportName} export`, async () => {
				await assert.rejects(getDuration(fileURLToPath(import.meta.url)));
			});

			it(`rejects a wrong-type input via the ${exportName} export`, async () => {
				await assert.rejects(getDuration(0));
			});
		}
	});
}

describe("ESM-first packaging", () => {
	const packageJson = require("get-video-duration/package.json");

	it("declares ESM as the root package format and default entry", () => {
		assert.equal(packageJson.type, "module");
		assert.equal(packageJson.types, "dist/index.d.ts");
		assert.equal(packageJson.exports["."].default, "./dist/index.js");
	});

	it("provides module-specific declaration extensions", () => {
		assert.equal(packageJson.exports["."].import.types, "./dist/index.d.ts");
		assert.equal(packageJson.exports["."].require.types, "./dist/index.d.cts");
	});

	it("works when a fresh CommonJS consumer loads the package first", () => {
		const output = execFileSync(
			process.execPath,
			[
				"--input-type=commonjs",
				"--eval",
				`const assert = require('node:assert/strict');
const { getVideoDurationInSeconds, default: getDuration } = require('get-video-duration');
assert.equal(getDuration, getVideoDurationInSeconds);
const result = getDuration(${JSON.stringify(sample)});
assert.ok(result instanceof Promise);
result.then(duration => {
  console.log(Math.round(duration));
}).catch(error => { console.error(error); process.exitCode = 1; });`,
			],
			{
				cwd: fileURLToPath(new URL("../", import.meta.url)),
				encoding: "utf8",
			},
		);
		assert.equal(output.trim(), String(expectedDuration));
	});
});
