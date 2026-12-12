import { defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "cf-images",
		compatibilityDate: "2024-09-23",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "cf-images/index.js",
		triggers: [
			triggers.fetch({
				pattern: "https://mdleom.com/images/*",
				zone: "mdleom.com",
			}),
		],
	},
});
