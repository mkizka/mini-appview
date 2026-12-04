import { LexRouter } from "@atproto/lex-server";

import getTimeline from "./lexicons/app/bsky/feed/getTimeline.js";

const router = new LexRouter();
router.add(getTimeline, async () => {
	// mkizka.netの投稿を5件だけ返す
	const res = await fetch(
		"https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=mkizka.net&limit=5",
	);
	const { feed } = getTimeline.output.schema.parse(await res.json());
	return { body: { feed } };
});

export default {
	fetch(request) {
		const { host, pathname } = new URL(request.url);
		// PDSがatproto-proxyヘッダのdid:webからAppViewの場所を調べるためのDIDドキュメント
		if (pathname === "/.well-known/did.json") {
			return Response.json({
				"@context": ["https://www.w3.org/ns/did/v1"],
				id: `did:web:${host}`,
				service: [
					{
						id: "#bsky_appview",
						type: "BskyAppView",
						serviceEndpoint: `https://${host}`,
					},
				],
			});
		}
		return router.fetch(request);
	},
} satisfies ExportedHandler;
