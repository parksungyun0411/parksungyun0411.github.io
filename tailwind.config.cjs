/** @type {import('tailwindcss').Config} */
const lofi = require("daisyui/src/theming/themes")["lofi"];

module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
			},
		},
	},
	plugins: [require("@tailwindcss/typography"),require("daisyui")],
	daisyui: {
		// lofi 하나만 쓴다. 순검정을 한 단계 누그러뜨리고 카드·버튼·배지 라운드를 맞춘다.
		themes: [
			{
				lofi: {
					...lofi,
					"base-content": "#17181c",
					neutral: "#17181c",
					"--rounded-box": "0.5rem",
					"--rounded-btn": "0.25rem",
					"--rounded-badge": "0.25rem",
				},
			},
		],
		darkTheme: "lofi",
		logs: false, // Shows info about daisyUI version and used config in the console when building your CSS
	  }
}
