export default {
	type: 'smith',
	data: {
		datasets: [{
			label: 'My Dataset',
			data: [
				{real: 1, imag: 2},
				{real: 1, imag: 1},
				{real: 1, imag: -1}
			]
		}]
	},
	options: {
		elements: {
			point: {
				pointStyle: 'cross',
				radius: 10,
				hoverRadius: 10,
				borderColor: 'black'
			}
		}
	}
};
