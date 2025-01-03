// For Patient resources in EHDS2/ECDC.
//
// Defines the measures, which are used for constructing stratifiers, plus the CQL, which
// does the actual queries. The CQL is actually packed into templates in Focus, all that
// appears here are the template names as placeholders.
//
// The "expression" attributes in the measure definition refer to CQL variables, which
// supply the values that are used to fill the measure reports.
//
// InInitialPopulation is a boolean variable, and will supply "true" for every patient that matches
// the query. "Gender", etc., are variables that supply a single value for a single patient.
export const ehds2PatientMeasure = {
	key: 'patients',
	measure: {
		code: {
			text: 'patients'
		},
		population: [
			{
				code: {
					coding: [
						{
							system: 'http://terminology.hl7.org/CodeSystem/measure-population',
							code: 'initial-population'
						}
					]
				},
				criteria: {
					language: 'text/cql-identifier',
					expression: 'InInitialPopulation'
				}
			}
		],
		stratifier: [
			{
				code: {
					text: 'Gender'
				},
				criteria: {
					language: 'text/cql',
					expression: 'Gender'
				}
			},
			{
				code: {
					text: 'AgeClass'
				},
				criteria: {
					language: 'text/cql',
					expression: 'AgeClass'
				}
			},
			{
				code: {
					text: 'HospitalUnitType'
				},
				criteria: {
					language: 'text/cql',
					expression: 'HospitalUnitType'
				}
			},
			{
				code: {
					text: 'HospitalId'
				},
				criteria: {
					language: 'text/cql',
					expression: 'HospitalId'
				}
			},
			{
				code: {
					text: 'LaboratoryCode'
				},
				criteria: {
					language: 'text/cql',
					expression: 'LaboratoryCode'
				}
			}
		]
	},
	cql: `

EHDS2_UTIL

EHDS2_PATIENT

`
};

// For Observation resources in EHDS2/ECDC.
//
// Defines the measures, which are used for constructing stratifiers, plus the CQL, which
// does the actual queries. The CQL is actually packed into templates in Focus, all that
// appears here are the template names as placeholders.
//
// The "expression" attributes in the measure definition refer to CQL functions and variables, which
// supply the values that are used to fill the measure reports.
//
// Note the usage of the cqfm-populationBasis extension. This changes the way that measures
// are built. "ObservationList" is a variable that supplies a list of Observation resources, which are counted.
// "PathogenCode", etc., are functions that take an Observation as an argument and return a
// single string value.
//
// The CQL in this measure depends on function(s) defined in EHDS2_UTIL
export const ehds2ObservationMeasure = {
	key: 'observations',
	measure: {
		code: {
			text: 'observations'
		},
		extension: [
			{
				url: 'http://hl7.org/fhir/us/cqfmeasures/StructureDefinition/cqfm-populationBasis',
				valueCode: 'Observation'
			}
		],
		population: [
			{
				code: {
					coding: [
						{
							system: 'http://terminology.hl7.org/CodeSystem/measure-population',
							code: 'initial-population'
						}
					]
				},
				criteria: {
					language: 'text/cql-identifier',
					expression: 'ObservationList'
				}
			}
		],
		stratifier: [
			{
				code: {
					text: 'PathogenCode'
				},
				criteria: {
					language: 'text/cql',
					expression: 'PathogenCode'
				}
			},
			{
				code: {
					text: 'AntibioticCode'
				},
				criteria: {
					language: 'text/cql',
					expression: 'AntibioticCode'
				}
			},
			{
				code: {
					text: 'SirCode'
				},
				criteria: {
					language: 'text/cql',
					expression: 'SirCode'
				}
			},
			{
				code: {
					text: 'DataSource'
				},
				criteria: {
					language: 'text/cql',
					expression: 'DataSource'
				}
			},
			{
				code: {
					text: 'IsolateId'
				},
				criteria: {
					language: 'text/cql',
					expression: 'IsolateId'
				}
			},
			{
				code: {
					text: 'PatientType'
				},
				criteria: {
					language: 'text/cql',
					expression: 'PatientType'
				}
			},
			{
				code: {
					text: 'ReferenceGuidelinesSir'
				},
				criteria: {
					language: 'text/cql',
					expression: 'ReferenceGuidelinesSir'
				}
			},
			{
				code: {
					text: 'ReportingCountry'
				},
				criteria: {
					language: 'text/cql',
					expression: 'ReportingCountry'
				}
			},
			{
				code: {
					text: 'YearDateUsedForStatistics'
				},
				criteria: {
					language: 'text/cql',
					expression: 'YearDateUsedForStatistics'
				}
			},
			{
				code: {
					text: 'YearMonthDateUsedForStatistics'
				},
				criteria: {
					language: 'text/cql',
					expression: 'YearMonthDateUsedForStatistics'
				}
			},
			{
				code: {
					text: 'YearDateValidFrom'
				},
				criteria: {
					language: 'text/cql',
					expression: 'YearDateValidFrom'
				}
			},
			{
				code: {
					text: 'YearMonthDateValidFrom'
				},
				criteria: {
					language: 'text/cql',
					expression: 'YearMonthDateValidFrom'
				}
			}
		]
	},
	cql: `
      
EHDS2_OBSERVATION

`
};

// For Specimen resources in EHDS2/ECDC.
//
// The CQL in this measure depends on function(s) defined in EHDS2_UTIL
export const ehds2SpecimenMeasure = {
	key: 'specimens',
	measure: {
		code: {
			text: 'specimens'
		},
		extension: [
			{
				url: 'http://hl7.org/fhir/us/cqfmeasures/StructureDefinition/cqfm-populationBasis',
				valueCode: 'Specimen'
			}
		],
		population: [
			{
				code: {
					coding: [
						{
							system: 'http://terminology.hl7.org/CodeSystem/measure-population',
							code: 'initial-population'
						}
					]
				},
				criteria: {
					language: 'text/cql-identifier',
					expression: 'SpecimenList'
				}
			}
		],
		stratifier: [
			{
				code: {
					text: 'SpecimenIsolateId'
				},
				criteria: {
					language: 'text/cql',
					expression: 'SpecimenIsolateId'
				}
			}
		]
	},
	cql: `
      
EHDS2_SPECIMEN

`
};
