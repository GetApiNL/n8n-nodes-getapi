import type { INodeProperties } from 'n8n-workflow';
import { handleResponse, houseExtras, request } from '../shared';

export const propertyOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['property'] } },
		options: [
			{
				name: 'Get Energy Label',
				value: 'energyLabel',
				description: 'Get the registered energy label (EP-Online) for an address',
				action: 'Get an energy label',
				routing: {
					request: request('GET', '/v1/property/energy-label'),
					output: { postReceive: [handleResponse()] },
				},
			},
			{
				name: 'Get Energy Labels by Postcode',
				value: 'energyLabelsByPostcode',
				description: 'Get the number of homes per energy label class for a postcode or postcode area',
				action: 'Get energy labels by postcode',
			},
			{
				name: 'Get Property Data',
				value: 'propertyData',
				description: 'Get combined property data: BAG, energy label, WOZ value and more',
				action: 'Get property data',
				routing: {
					request: request('GET', '/v1/property/pandgegevens'),
					output: { postReceive: [handleResponse()] },
				},
			},
			{
				name: 'Get WOZ Value',
				value: 'wozValue',
				description: 'Get the WOZ value of a property, including the last three years (10 credits)',
				action: 'Get a WOZ value',
				routing: {
					request: request('GET', '/v1/property/woz-waarde'),
					output: { postReceive: [handleResponse()] },
				},
			},
		],
		default: 'wozValue',
	},
];

export const propertyFields: INodeProperties[] = [
	{
		displayName: 'Postcode',
		name: 'postcode',
		type: 'string',
		required: true,
		default: '',
		placeholder: '3023KN',
		description: 'Dutch postcode, with or without a space',
		displayOptions: {
			show: { resource: ['property'], operation: ['wozValue', 'propertyData'] },
		},
		routing: { send: { type: 'query', property: 'postcode' } },
	},
	{
		displayName: 'Postcode',
		name: 'energyLabelPostcode',
		type: 'string',
		required: true,
		default: '',
		placeholder: '3023KN',
		description: 'Dutch postcode, with or without a space',
		displayOptions: { show: { resource: ['property'], operation: ['energyLabel'] } },
		routing: { send: { type: 'query', property: 'zipcode' } },
	},
	{
		displayName: 'Postcode or Postcode Area',
		name: 'postcodeArea',
		type: 'string',
		required: true,
		default: '',
		placeholder: '1012',
		description: 'A postcode area (1012) or a full postcode (1012LG)',
		displayOptions: { show: { resource: ['property'], operation: ['energyLabelsByPostcode'] } },
		routing: {
			request: {
				method: 'GET',
				url: '=/v1/property/energy-label/postcode/{{ toPathSegment(String($value).replace(/\\s+/g, "")) }}',
				ignoreHttpStatusErrors: true,
			},
			output: { postReceive: [handleResponse()] },
		},
	},
	{
		displayName: 'House Number',
		name: 'houseNumber',
		type: 'number',
		required: true,
		typeOptions: { minValue: 1, maxValue: 99999 },
		default: 1,
		description: 'The numeric part of the house number only',
		displayOptions: {
			show: {
				resource: ['property'],
				operation: ['wozValue', 'propertyData', 'energyLabel'],
			},
		},
		routing: { send: { type: 'query', property: 'house_number' } },
	},
	houseExtras('property', ['wozValue', 'propertyData']),
	houseExtras(
		'property',
		['energyLabel'],
		[
			{
				displayName: 'Live',
				name: 'live',
				type: 'boolean',
				default: true,
				description:
					'Whether to skip the cache and request the label directly from EP-Online. This can take up to 30 seconds and fails when EP-Online is down.',
				routing: { send: { type: 'query', property: 'live' } },
			},
		],
	),
];
