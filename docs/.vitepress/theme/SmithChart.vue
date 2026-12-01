<script setup>
// A chart of the given config, drawn with the sources of this repository rather
// than a published release, so that the docs show the code they document.
import {onMounted, onUnmounted, ref} from 'vue';
import {Chart, registerables} from 'chart.js';
import {SmithController, SmithScale} from '../../../src/index.ts';

Chart.register(...registerables, SmithController, SmithScale);

const props = defineProps({
	config: {type: Object, required: true}
});

// A copy of the objects and arrays of the config, keeping its functions, such as
// label callbacks.
function clone(value) {
	if (Array.isArray(value)) {
		return value.map(clone);
	}
	if (value && Object.getPrototypeOf(value) === Object.prototype) {
		return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clone(item)]));
	}
	return value;
}

const canvas = ref(null);
let chart = null;

onMounted(() => {
	// Chart.js writes to the config: give it a copy, for the page to be revisited.
	chart = new Chart(canvas.value, clone(props.config));
});

onUnmounted(() => {
	if (chart) {
		chart.destroy();
		chart = null;
	}
});
</script>

<template>
	<div class="smith-chart">
		<canvas ref="canvas" />
	</div>
</template>

<style scoped>
.smith-chart {
	max-width: 500px;
	margin: 16px auto;
}
</style>
