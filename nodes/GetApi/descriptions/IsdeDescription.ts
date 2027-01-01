import type { INodeProperties } from 'n8n-workflow';
import { handleResponse, request } from '../shared';

export const isdeOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['isde'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				description: 'Get the product details and subsidy amount for an ISDE meldcode',
				action: 'Get an ISDE meldcode',
			},
			{
				name: 'Search',
				value: 'search',
				description: 'Search ISDE products by brand, model or part of a meldcode',
				action: 'Search ISDE meldcodes',
				routing: {
					request: request('GET', '/v1/isde/meldcodes'),
					output: { postReceive: [handleResponse('results')] },
				},
			},
		],
		default: 'search',
	},
];

export const isdeFields: INodeProperties[] = [
	// ----- Get -----
	{
		displayName: 'Meldcode',
		name: 'meldcode',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'KA01209',
		description: 'The ISDE meldcode from the RVO lists',
		displayOptions: { show: { resource: ['isde'], operation: ['get'] } },
		routing: {
			request: {
				method: 'GET',
				url: '=/v1/isde/meldcodes/{{ toPathSegment($value) }}',
				ignoreHttpStatusErrors: true,
			},
			output: { postReceive: [handleResponse()] },
		},
	},

	// ----- Search -----
	{
		displayName: 'Search Text',
		name: 'isdeQuery',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'alpha innotec',
		description: 'Brand, model or part of a meldcode (2 to 100 characters). Every word must match.',
		displayOptions: { show: { resource: ['isde'], operation: ['search'] } },
		routing: { send: { type: 'query', property: 'q' } },
	},
	{
		displayName: 'Additional Fields',
		name: 'isdeFilters',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource: ['isde'], operation: ['search'] } },
		options: [
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 100 },
				default: 25,
				description: 'Maximum number of products to return (1 to 100)',
				routing: { send: { type: 'query', property: 'limit' } },
			},
			{
				displayName: 'Product Type',
				name: 'productType',
				type: 'options',
				options: [
					{ name: 'Glass', value: 'glas' },
					{ name: 'Heat Pump', value: 'warmtepomp' },
					{ name: 'Insulation', value: 'isolatie' },
					{ name: 'Solar Water Heater', value: 'zonneboiler' },
					{ name: 'Ventilation', value: 'ventilatie' },
				],
				default: 'warmtepomp',
				description: 'Only return products of this type',
				routing: { send: { type: 'query', property: 'soort' } },
			},
		],
	},
];
