# Changelog

## 0.1.0
- **API spec updated to the version of 1 January 2027** ([openapi.json](https://getapi.nl/openapi.json), 37 paths). New since the previous spec: `/v1/isde/meldcodes`, `/v1/isde/meldcodes/{meldcode}`, `/v1/property/energy-label/postcode/{zipcode}` and the `live` parameter on `/v1/property/energy-label`.
- New resource ISDE Subsidy, with Search and Get for ISDE meldcodes and subsidy amounts (RVO)
- New operation Property: Get Energy Labels by Postcode
- New field Live on Get Energy Label, to skip the cache and ask EP-Online directly. The output now contains `_meta` with `cached` and `disruption`.
- The "no credits left" message no longer mentions monthly credits: GetAPI credits are prepaid
- The client header reports the same version as package.json again, and CI now checks this

## 0.0.5
- Version update for N8N

## 0.0.2 - 0.0.4
- Updated the tags of the package
- The correct documentation link to GetAPI docs

## 0.0.1
- First version: Company (KVK), Address (BAG), Property and Validation resources.
