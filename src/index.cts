// Keep the implementation ESM-only; CommonJS callers retain the same async API.
const getVideoDurationInSeconds: typeof import("./index.js").default = async (
	input,
	ffprobePath,
) => {
	const { default: getDuration } = await import("./index.js");
	return getDuration(input, ffprobePath);
};

export default getVideoDurationInSeconds;
export { getVideoDurationInSeconds };
