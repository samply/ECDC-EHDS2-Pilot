// VITE_TARGET_ENVIRONMENT should be set by the ci pipeline

import type { MeasureGroup, MeasureItem } from '@samply/lens'

import {
	ehds2PatientMeasure,
	ehds2ObservationMeasure,
	ehds2SpecimenMeasure
} from '../measures';


export const genderHeaders: Map<string, string> = new Map<string, string>()
	.set('male', 'männlich')
	.set('female', 'weiblich')
	.set('other', 'Divers, Intersexuell')
	.set('unknown', 'unbekannt');


export const barChartBackgroundColors: string[] = ['#4dc9f6', '#3da4c7'];

/**
 * Array of measure groups for different backends
 */
export const measures: MeasureGroup[] = [
	{
		name: "DKTK",
		measures: [
			ehds2PatientMeasure as MeasureItem,
			ehds2ObservationMeasure as MeasureItem,
			ehds2SpecimenMeasure as MeasureItem
		],
	},
];

export const backendMeasures = `DKTK_STRAT_DEF_IN_INITIAL_POPULATION`;
