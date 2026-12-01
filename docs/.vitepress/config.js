import {defineConfig} from 'vitepress';

export default defineConfig({
	title: 'chartjs-chart-smith',
	description: 'Smith chart extension to Chart.js',
	base: '/chartjs-chart-smith/',
	// The charts embedded in the pages use the default colors of Chart.js, for light pages.
	appearance: false,
	themeConfig: {
		// The guide's sections are level 3 headings.
		outline: [2, 3],
		nav: [
			{text: 'Guide', link: '/'},
			{text: 'Examples', link: '/examples'},
			{text: 'Migration', link: '/migration'}
		],
		sidebar: [
			{text: 'Introduction', link: '/'},
			{text: 'Examples', link: '/examples'},
			{text: 'Migration from 0.x', link: '/migration'}
		],
		socialLinks: [
			{icon: 'github', link: 'https://github.com/chartjs/chartjs-chart-smith'}
		],
		editLink: {
			pattern: 'https://github.com/chartjs/chartjs-chart-smith/edit/master/docs/:path'
		},
		footer: {
			message: 'Released under the MIT license.',
			copyright: `Copyright © ${new Date().getFullYear()} Chart.js contributors.`
		}
	}
});
