import type {SuiteConfiguration} from "sap/ui/test/starter/config"; // Available since UI5 1.142
export default {
	name: "Testsuite for the Kata Template",
	defaults: {
		page: "ui5://test-resources/ui5/typescript/helloworld/Test.qunit.html?testsuite={suite}&test={name}",
		qunit: {
			version: 2
		},
		sinon: {
			version: 4
		},
		ui5: {
			theme: "sap_horizon"
		},
		loader: {
			paths: {
				"ui5/typescript/helloworld": "../",
				"unit": "./unit",
				"util": "../util"
			}
		}
	},
	tests: {
		"unit/unitTests": {
			title: "QUnit test suite for the Kata Template"
		}
	}
} satisfies SuiteConfiguration;
