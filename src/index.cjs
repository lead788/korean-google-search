'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	googleSearch: { path: "/rest/google_search", method: "POST" },
};

/** 구글 검색 */
function googleSearch(input, options) {
	return request(OPS.googleSearch, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		googleSearch: bind(googleSearch),
	};
}

module.exports = googleSearch;
module.exports.default = googleSearch;
Object.assign(module.exports, { googleSearch, createClient, ApickError });
