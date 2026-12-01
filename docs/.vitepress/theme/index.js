import DefaultTheme from 'vitepress/theme';
import SmithChart from './SmithChart.vue';

export default {
	extends: DefaultTheme,
	enhanceApp({app}) {
		app.component('SmithChart', SmithChart);
	}
};
