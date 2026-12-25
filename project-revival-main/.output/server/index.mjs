globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { t as FastResponse } from "./_libs/srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-25T03:27:49.564Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"112-ic3EIMgB8tSOZeOV91qYriWOSBo\"",
		"mtime": "2026-12-25T03:27:49.564Z",
		"size": 274,
		"path": "../public/favicon.svg"
	},
	"/assets/_owner-BtXRT5x4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b5f-P1Ybvb1tM/IzytoDxZoffzpu+6U\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 27487,
		"path": "../public/assets/_owner-BtXRT5x4.js"
	},
	"/assets/alert-dialog-DOsGYUZw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa3-Wef6iEWaWuMdrgIwWWQn1CvCLS4\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 4003,
		"path": "../public/assets/alert-dialog-DOsGYUZw.js"
	},
	"/assets/arrow-right-WzvDGBo2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-KBA80Y9lsdAKdyZ0I7o3ocsAiJY\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 155,
		"path": "../public/assets/arrow-right-WzvDGBo2.js"
	},
	"/assets/attention-Br_aHa-F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae2-Y1AxzoWj9dXygLnxxtfKd6W0NSg\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 2786,
		"path": "../public/assets/attention-Br_aHa-F.js"
	},
	"/assets/alerts-D-DM9cXA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12d4-yFEbPfqsHevJ7iqITGTzf7CnC1U\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 4820,
		"path": "../public/assets/alerts-D-DM9cXA.js"
	},
	"/assets/attention-analytics-CxvI5Kya.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e13-VO1nisG8CuPkEBgWkskMb5yNeho\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 7699,
		"path": "../public/assets/attention-analytics-CxvI5Kya.js"
	},
	"/assets/PageHeader-B0ZvLIgL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23c-pa5Mq/GlASWM5jpGxeBUWvJ6h1g\"",
		"mtime": "2026-12-25T03:27:47.975Z",
		"size": 572,
		"path": "../public/assets/PageHeader-B0ZvLIgL.js"
	},
	"/assets/batch-store-B_uqrKME.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b6-CPi2ihUCfi7UQmRBLUDBUF7Pae4\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 950,
		"path": "../public/assets/batch-store-B_uqrKME.js"
	},
	"/assets/AttentionChart-DSaOdLoQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6155f-14r4XQ7Qr2eZ2D/nE0wa09EZpL0\"",
		"mtime": "2026-12-25T03:27:47.975Z",
		"size": 398687,
		"path": "../public/assets/AttentionChart-DSaOdLoQ.js"
	},
	"/assets/button-Dav8LGuc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8dc9-thZzpKXFkI/+eGnC2tT5FHLFeMo\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 36297,
		"path": "../public/assets/button-Dav8LGuc.js"
	},
	"/assets/dashboard-BNdl_ReR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e11-ybO+TIVGVuA2QsUqv7KNz0VpCmo\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 7697,
		"path": "../public/assets/dashboard-BNdl_ReR.js"
	},
	"/assets/check-Cvfr1bCa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"72-BcwbKnIqQzDVUsA5qFYXGQZfgm8\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 114,
		"path": "../public/assets/check-Cvfr1bCa.js"
	},
	"/assets/dialog-DehNf3QS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"869-daIkK9IdZZU5EdsXWyWjAgVarMA\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 2153,
		"path": "../public/assets/dialog-DehNf3QS.js"
	},
	"/assets/dist-B4d4fudL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1db-HkAzYOW816CiRNUcBkaCq0K+Ic4\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 475,
		"path": "../public/assets/dist-B4d4fudL.js"
	},
	"/assets/Logo-C14QKBzi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-KnKDDisgBIE3qGtpM7j9DH2ZXy4\"",
		"mtime": "2026-12-25T03:27:47.975Z",
		"size": 906,
		"path": "../public/assets/Logo-C14QKBzi.js"
	},
	"/assets/dist-BRM5MRQT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2204-9aAH4iUDd6ruD0x/BRuedigTWnw\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 8708,
		"path": "../public/assets/dist-BRM5MRQT.js"
	},
	"/assets/dist-C38bDeaa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"215e-IYGNiRo/u8KSux6wqoN4LjSws7M\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 8542,
		"path": "../public/assets/dist-C38bDeaa.js"
	},
	"/assets/dist-CGilenE2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f91-/ltboA98kFjJ7mNIYu2DL3u2Bo0\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 3985,
		"path": "../public/assets/dist-CGilenE2.js"
	},
	"/assets/dist-CW2Ye14C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1714-2VtOMHUnBveFejp2BozBKNjyDrw\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 5908,
		"path": "../public/assets/dist-CW2Ye14C.js"
	},
	"/assets/StatStrip-BRZBrRID.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e0-hJtaeCKkTRg3hF4SHGqtAGFi9AE\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 992,
		"path": "../public/assets/StatStrip-BRZBrRID.js"
	},
	"/assets/centre-oW0Cb7AP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"89-b6aASW2S32gYiJ5OYpJy+tmlPg0\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 137,
		"path": "../public/assets/centre-oW0Cb7AP.js"
	},
	"/assets/dist-BidEcZuq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e112-r/j7qSEvgS9ys6NNXadqK/gG44s\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 57618,
		"path": "../public/assets/dist-BidEcZuq.js"
	},
	"/assets/auth-store-CCVy_MsM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a0dfc-e6/G3i7wzzbZrQk7CMSuW9Jog18\"",
		"mtime": "2026-12-25T03:27:47.976Z",
		"size": 658940,
		"path": "../public/assets/auth-store-CCVy_MsM.js"
	},
	"/assets/input-BRN6LDxc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"296-IJBgfJeABz9tfspn5aKR1UOBNk4\"",
		"mtime": "2026-12-25T03:27:47.978Z",
		"size": 662,
		"path": "../public/assets/input-BRN6LDxc.js"
	},
	"/assets/html2canvas-CA7kyov8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b46-1bD3NUT0o78L/KUDivNJ6s7fDy4\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 199494,
		"path": "../public/assets/html2canvas-CA7kyov8.js"
	},
	"/assets/index.es-D5xVGecn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27410-sjncTpQeDTI9+dvuADZA/FgJpnI\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 160784,
		"path": "../public/assets/index.es-D5xVGecn.js"
	},
	"/assets/index-BSMYLJ1P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a370-+tKpKVRlwbMvIay4Em/6UhYMV/M\"",
		"mtime": "2026-12-25T03:27:47.975Z",
		"size": 303984,
		"path": "../public/assets/index-BSMYLJ1P.js"
	},
	"/assets/layers-BP3sIzR3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"288-LkTrtvyugUg9bnafTsVGxfNho0c\"",
		"mtime": "2026-12-25T03:27:47.978Z",
		"size": 648,
		"path": "../public/assets/layers-BP3sIzR3.js"
	},
	"/assets/login-BT22XzF3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30ce-1NJuG64kMcV4YBuQ1bDaJX8o4Ck\"",
		"mtime": "2026-12-25T03:27:47.978Z",
		"size": 12494,
		"path": "../public/assets/login-BT22XzF3.js"
	},
	"/assets/play-BPvhkyr9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4-efXud6N7Y+7JaIrMUETm+eeGWO8\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 180,
		"path": "../public/assets/play-BPvhkyr9.js"
	},
	"/assets/my-classes-D_jJV5rj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5251-eXrxbPHJxazpoqB0WE3MEPUtDds\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 21073,
		"path": "../public/assets/my-classes-D_jJV5rj.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/privacy-store-lshuh_eW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"70f-VnY50lyADBwmpwWSEui+5q2PEUE\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 1807,
		"path": "../public/assets/privacy-store-lshuh_eW.js"
	},
	"/assets/privacy-consent-BK0mq_cP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46dc-rGXAM4tOpdEbbrhG+a1MAvHCijw\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 18140,
		"path": "../public/assets/privacy-consent-BK0mq_cP.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 716,
		"path": "../public/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/scan-face-B2LRO8qP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19b-me/3qH+MB2YBsqwEOf03YigfnTE\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 411,
		"path": "../public/assets/scan-face-B2LRO8qP.js"
	},
	"/assets/purify.es-wr3JOVVh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7ede-0177WOYoWwEiLIlKwPaFS+ChtxQ\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 32478,
		"path": "../public/assets/purify.es-wr3JOVVh.js"
	},
	"/assets/session-history-DSbnKYbZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f10-H2T+MukHBSQUGBev8T62JNgpeIE\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 3856,
		"path": "../public/assets/session-history-DSbnKYbZ.js"
	},
	"/assets/select-BxdFep02.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bc3-UFijMH+A8fXZN199eL7bllT/Hk0\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 23491,
		"path": "../public/assets/select-BxdFep02.js"
	},
	"/assets/label-yN1PCitU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d9-MfqOb2I787Zu6E2zEJDCAOiJ4do\"",
		"mtime": "2026-12-25T03:27:47.978Z",
		"size": 729,
		"path": "../public/assets/label-yN1PCitU.js"
	},
	"/assets/session-reports-DVQf0QWE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ca4-tdOStxTaX2MgfyxHxAkHS7o1CTI\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 15524,
		"path": "../public/assets/session-reports-DVQf0QWE.js"
	},
	"/assets/download-gQCQSPPS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"547c-L7XaK28cQ+Epx28RW1hZnt8AR80\"",
		"mtime": "2026-12-25T03:27:47.977Z",
		"size": 21628,
		"path": "../public/assets/download-gQCQSPPS.js"
	},
	"/assets/live-monitor-D1KjkH0P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"aec8-SVmxMh+lo3cwXdnphtqITOvHAws\"",
		"mtime": "2026-12-25T03:27:47.978Z",
		"size": 44744,
		"path": "../public/assets/live-monitor-D1KjkH0P.js"
	},
	"/assets/jspdf.es.min-BzUhROYO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61834-bKOKQ58ea47lb46f6GzffUpITmc\"",
		"mtime": "2026-12-25T03:27:47.978Z",
		"size": 399412,
		"path": "../public/assets/jspdf.es.min-BzUhROYO.js"
	},
	"/assets/link-CcvW8buN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f83c-RQvAh1j+japp2++N52uCacmtbho\"",
		"mtime": "2026-12-25T03:27:47.978Z",
		"size": 63548,
		"path": "../public/assets/link-CcvW8buN.js"
	},
	"/assets/page-head-DrNaFn0C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f71-fi5UvsmOhlZC3Q/VA8Qd1qKGnxw\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 3953,
		"path": "../public/assets/page-head-DrNaFn0C.js"
	},
	"/assets/loader-circle-ME5tFF4f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"86-QYKBWpyedXWbfZOwk9o7g0YKCDY\"",
		"mtime": "2026-12-25T03:27:47.978Z",
		"size": 134,
		"path": "../public/assets/loader-circle-ME5tFF4f.js"
	},
	"/assets/session-store-CitrWmPv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42e-5pRtA8MS5ij2OTBnUXUNLYL50Nw\"",
		"mtime": "2026-12-25T03:27:47.979Z",
		"size": 1070,
		"path": "../public/assets/session-store-CitrWmPv.js"
	},
	"/assets/shield-check-Bskhdm6b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"136-8SYTW+6r6XqqPHG1v7GTAEzapNM\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 310,
		"path": "../public/assets/shield-check-Bskhdm6b.js"
	},
	"/assets/table-CGMpTtxo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a0-fZuexDuqz5lon6cPPwHZQE1nP9g\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 1696,
		"path": "../public/assets/table-CGMpTtxo.js"
	},
	"/assets/switch-BTe5LNsG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1188-ot4KBbUhm7rFr0a3R5qHqZy96Os\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 4488,
		"path": "../public/assets/switch-BTe5LNsG.js"
	},
	"/assets/triangle-alert-DHQyiZca.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ff-7KQNoBPuEOyaWFns5RE4zj01hM8\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 255,
		"path": "../public/assets/triangle-alert-DHQyiZca.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 271,
		"path": "../public/assets/typeof-B5XbjTb1.js"
	},
	"/assets/tooltip-AxRsvg2O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23ba-v47fL/bbinWFJlhPQn5rQnpK1tE\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 9146,
		"path": "../public/assets/tooltip-AxRsvg2O.js"
	},
	"/assets/use-today-vp8P4g6D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-3Gijkdt1GT/TDqSd+6X+SGRXLzU\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 237,
		"path": "../public/assets/use-today-vp8P4g6D.js"
	},
	"/assets/styles-CAyoDGTn.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"14b22-5XZh/9pPMD/svGGOVQ81aVL+slQ\"",
		"mtime": "2026-12-25T03:27:47.981Z",
		"size": 84770,
		"path": "../public/assets/styles-CAyoDGTn.css"
	},
	"/assets/useNavigate-CwGXIB6l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-vhQl614D2snE3qe2EQs9Junsllk\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 271,
		"path": "../public/assets/useNavigate-CwGXIB6l.js"
	},
	"/assets/useMatch-BL1kFMFC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"94d-8ymlg7yDwALD+iggwxbtFHwNgHk\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 2381,
		"path": "../public/assets/useMatch-BL1kFMFC.js"
	},
	"/assets/x-DGxm0MSc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-H49kWpeth94tjXasRmn0/ARLmKs\"",
		"mtime": "2026-12-25T03:27:47.981Z",
		"size": 144,
		"path": "../public/assets/x-DGxm0MSc.js"
	},
	"/assets/workflow-store-BC4HArfy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2637-3BRHMmgg2+tYJaX6JlS6LQemCiU\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 9783,
		"path": "../public/assets/workflow-store-BC4HArfy.js"
	},
	"/assets/useRouter-CVw_maPG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2-EEnoiWM9DFMS8ay8aAPoE7Rw/OI\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 194,
		"path": "../public/assets/useRouter-CVw_maPG.js"
	},
	"/assets/vision_bundle-CA08cM0a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"288d9-n7oqGd8/voOPRJrVF8LErFw7pzw\"",
		"mtime": "2026-12-25T03:27:47.980Z",
		"size": 166105,
		"path": "../public/assets/vision_bundle-CA08cM0a.js"
	},
	"/models/face_landmarker.task": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"395a04-scrLYYJDcIanI0qfx33gSZ0YBNo\"",
		"mtime": "2026-12-25T03:27:49.565Z",
		"size": 3758596,
		"path": "../public/models/face_landmarker.task"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+4108cfd3059e2962/node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_zKfU4X = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_zKfU4X
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+4108cfd3059e2962/node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+4108cfd3059e2962/node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+4108cfd3059e2962/node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+4108cfd3059e2962/node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
