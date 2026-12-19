import { create_server } from '../output/server/index.js';
const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set([".assetsignore","0.png","1.png","2.png","3.png","4.png","5.png","favicon.svg"]),
	mime_types: {".png":"image/png",".svg":"image/svg+xml"},
	client: {start:"_app/immutable/entry/start.DgbsF7sO.js",app:"_app/immutable/entry/app.CFtR8jQP.js",imports:["_app/immutable/entry/start.DgbsF7sO.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/R788qrqa.js","_app/immutable/chunks/K5fuhHRB.js","_app/immutable/chunks/C7niVNHU.js","_app/immutable/chunks/BqIjL5WU.js","_app/immutable/entry/app.CFtR8jQP.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('../output/server/nodes/0.js')),
		__memo(() => import('../output/server/nodes/1.js')),
		__memo(() => import('../output/server/nodes/2.js')),
		__memo(() => import('../output/server/nodes/3.js')),
		__memo(() => import('../output/server/nodes/4.js')),
		__memo(() => import('../output/server/nodes/5.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/battle",
			pattern: /^\/battle\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/exchange",
			pattern: /^\/exchange\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/stats",
			pattern: /^\/stats\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
export const server = create_server(manifest);