// Registers Chart.js and the smith chart under test, and exposes the sample
// helpers under the names the fenced sample code expects.
// vuepress-theme-chartjs built this list from themeConfig.chart.imports and
// injected it through a global mixin; a plain module is enough here.
import '../../scripts/register.js'
import * as Utils from '../../scripts/utils.js'

export const imports = { Utils }
