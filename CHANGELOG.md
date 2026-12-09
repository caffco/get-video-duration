# Changelog

## [6.0.0](https://github.com/caffco/get-video-duration/compare/v5.0.0...v6.0.0) (2026-12-09)

### ⚠ BREAKING CHANGES

- requires Node.js 22 or later, the package is an ES module with an exports map, and the path to ffprobe given as second argument is ignored. Drops support for rtmp and ftp protocols.

### Features

- replace ffprobe with music-metadata ([#480](https://github.com/caffco/get-video-duration/issues/480)) ([63bbd62](https://github.com/caffco/get-video-duration/commit/63bbd62d5176a7c044e4177ffc0f7bf89456adae))

### Bug Fixes

- **tests:** update Big Buck Bunny source URL ([3064528](https://github.com/caffco/get-video-duration/commit/30645283ec96717ca682b0bb69676f521fb9d688))
- **tests:** use bundled fixture instead of external video URL ([#423](https://github.com/caffco/get-video-duration/issues/423)) ([a70a922](https://github.com/caffco/get-video-duration/commit/a70a92240f73241b8f137b96696836b9cc42af2e))

### Dependencies

- **deps:** bump brace-expansion from 1.1.12 to 1.1.16 ([#418](https://github.com/caffco/get-video-duration/issues/418)) ([582586e](https://github.com/caffco/get-video-duration/commit/582586ee40e79209378b88861a37ffa05524961f))
- **deps:** bump brace-expansion from 1.1.16 to 1.1.21 ([#446](https://github.com/caffco/get-video-duration/issues/446)) ([9b6aae0](https://github.com/caffco/get-video-duration/commit/9b6aae0b1c7e3b6731f0a6fce43402fff179928b))
- **deps:** bump cross-spawn from 6.0.6 to 6.0.10 ([#479](https://github.com/caffco/get-video-duration/issues/479)) ([027cf1d](https://github.com/caffco/get-video-duration/commit/027cf1dd15a14c22a9a256ee243ade5f1a8f884b))
- **deps:** bump execa from 10.0.0 to 10.1.0 ([#450](https://github.com/caffco/get-video-duration/issues/450)) ([e19bf0d](https://github.com/caffco/get-video-duration/commit/e19bf0da4fbf6abf2d6159dbd22cc5023107356b))
- **deps:** bump execa from 10.1.0 to 10.1.1 ([#455](https://github.com/caffco/get-video-duration/issues/455)) ([1aacffe](https://github.com/caffco/get-video-duration/commit/1aacffe69c5e3494aaeed642bc38d10bf73fc66e))
- **deps:** bump execa from 10.1.1 to 10.2.0 ([#458](https://github.com/caffco/get-video-duration/issues/458)) ([a1982ce](https://github.com/caffco/get-video-duration/commit/a1982ce2b09962f32e8ec247abef35c551532e2b))
- **deps:** bump execa from 10.2.0 to 10.2.1 ([#459](https://github.com/caffco/get-video-duration/issues/459)) ([cb28f00](https://github.com/caffco/get-video-duration/commit/cb28f00951c9a5c8d62325521e718c3182efb45f))
- **deps:** bump execa from 9.6.0 to 10.0.0 ([#414](https://github.com/caffco/get-video-duration/issues/414)) ([e8e02ce](https://github.com/caffco/get-video-duration/commit/e8e02cea5a880ce322448ee3a1a8b772c4e2d66a))
- **deps:** bump ip-address from 10.1.0 to 10.2.0 ([913183b](https://github.com/caffco/get-video-duration/commit/913183b5ead142afbb7ec12603cf737b26b34c2b))
- **deps:** bump minimatch from 3.1.2 to 3.1.5 ([#434](https://github.com/caffco/get-video-duration/issues/434)) ([fa193c0](https://github.com/caffco/get-video-duration/commit/fa193c0d46e8870cdb3c7b9f6e4298d14d00db16))
- **deps:** bump postcss from 8.5.19 to 8.5.26 ([#424](https://github.com/caffco/get-video-duration/issues/424)) ([a3b6e1f](https://github.com/caffco/get-video-duration/commit/a3b6e1f941ef81b83166f18717c1f7b243320627))
- **deps:** bump postcss from 8.5.8 to 8.5.15 ([3e7cacf](https://github.com/caffco/get-video-duration/commit/3e7cacf0780cb5413d385918e62df29f8c6a75f9))
- **deps:** bump shell-quote from 1.10.0 to 1.12.0 ([#449](https://github.com/caffco/get-video-duration/issues/449)) ([889c386](https://github.com/caffco/get-video-duration/commit/889c386b69e8ea0901f63e6c4385cdd71ad09fc6))
- **deps:** bump shell-quote from 1.8.3 to 1.8.4 ([9b5578f](https://github.com/caffco/get-video-duration/commit/9b5578faf8906c6b62c03e98a4ffd9a4309b6a84))
- **deps:** bump shell-quote from 1.8.4 to 1.10.0 ([#417](https://github.com/caffco/get-video-duration/issues/417)) ([1631b71](https://github.com/caffco/get-video-duration/commit/1631b7188306d10ea5889da4dc675e0e313bc274))
- **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([#447](https://github.com/caffco/get-video-duration/issues/447)) ([39d3727](https://github.com/caffco/get-video-duration/commit/39d3727341bb48f74269e144b9182dd8c52f852a))
- **deps:** bump tar from 7.5.11 to 7.5.16 ([4a77faa](https://github.com/caffco/get-video-duration/commit/4a77faa0e925e5bbd0b5c66511424a019932e46e))
- **deps:** bump tar from 7.5.16 to 7.5.21 ([#416](https://github.com/caffco/get-video-duration/issues/416)) ([7af149b](https://github.com/caffco/get-video-duration/commit/7af149befb547641d19551435399e217eda901b0))
- **deps:** bump undici from 8.10.2 to 8.12.3 ([#462](https://github.com/caffco/get-video-duration/issues/462)) ([11d3986](https://github.com/caffco/get-video-duration/commit/11d39866b50de1912cc5b76e84963690513c20ae))
- **deps:** bump vite from 8.0.2 to 8.1.4 ([26510a9](https://github.com/caffco/get-video-duration/commit/26510a98d557490cad2c2c136899aaa28c4ac089))
- **deps:** update lockfiles ([3121c23](https://github.com/caffco/get-video-duration/commit/3121c2368ccbf36b1fb5411042de415871002822))
- **deps:** upgrade all dependencies ([0a6d95c](https://github.com/caffco/get-video-duration/commit/0a6d95ca8cc3500097164d0395a90726d4c203f3))

## 5.0.0

BREAKING:

- Increased minimum Node required version to Node 20.

Changed:

- Upgraded all dependencies to the latest version available.

## 4.1.0

Changed:

- Allow overriding `ffprobe` path by passing a second, optional, parameter.

## 4.0.0

BREAKING:

- Dropped support for Node 11 and 13.

Changed:

- Dependencies upgraded.

## 3.1.0

New:

- Add support for Apple Silicon (@Beekiper).

Changed:

- Upgrade `execa` to v5.0.0.

Misc:

- Refactor tests from Mocha to Jest.
- Move CI to Github Actions.

## 3.0.2

Changed:

- Upgrade @ffprobe-installer/ffprobe to v1.1.0.

## 3.0.1

Changed:

- Dependencies upgraded to their latest semver-compatible versions.

## 3.0.0

BREAKING:

- Replaced `ffprobe-static` by `@ffprobe-installer/ffprobe`

## 2.0.0

BREAKING:

- Minimum supported Node version is 10.0.0.

Changed:

- Upgrade `execa` to `4.0.0`
- Upgrade `ffprobe-static` to `3.0.0`
- Upgrade `is-stream` to `2.0.0`

## 1.0.3

Changed:

- Upgrade development dependencies

## 1.0.2

New:

- Add `getVideoDurationInSeconds` named export to easy inter-op with CommonJS modules

## 1.0.1

Changed:

- Don't export raw source code
- Package ES6-compatible module

## 1.0.0

New:

- Rewritten in TypeScript

## 0.4.0

New:

- No need to install ffprobe globally in the system

Changed:

- Upgraded dependencies to their latest version

## 0.3.0

Changed:

- Upgraded Execa to 0.10.0

## Older versions

> No changelog available for older versions.
