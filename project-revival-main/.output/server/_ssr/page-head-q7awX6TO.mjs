//#region node_modules/.nitro/vite/services/ssr/assets/page-head-q7awX6TO.js
function pageHead(title, description) {
	const fullTitle = `${title} · EduTrack AI`;
	return { meta: [
		{ title: fullTitle },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: fullTitle
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] };
}
//#endregion
export { pageHead as t };
