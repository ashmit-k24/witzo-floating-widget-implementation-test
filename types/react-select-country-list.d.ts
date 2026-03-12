declare module "react-select-country-list" {
	type CountryOption = {
		value: string;
		label: string;
	};

	type CountryListApi = {
		getData: () => CountryOption[];
	};

	export default function countryList(): CountryListApi;
}
