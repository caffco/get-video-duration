import { defineConfig } from "vitest/config";

export default defineConfig({
	// Vite's default TypeScript filter omits the CommonJS adapter's .cts source.
	oxc: { include: /\.([cm]?ts|[jt]sx)$/ },
	test: {
		globals: true,
		environment: "node",
		coverage: {
			provider: "v8",
			include: ["src/**/*.{ts,cts}"],
			reporter: ["text", "json", "lcov"],
		},
		include: ["test/**/*.test.ts"],
	},
});
