import { SELF } from "cloudflare:test";
import { expect, it } from "vite-plus/test";

it("did:webのDIDドキュメントでAppViewの場所を返す", async () => {
	const response = await SELF.fetch("https://example.com/.well-known/did.json");
	expect(await response.json()).toMatchObject({
		id: "did:web:example.com",
		service: [{ id: "#bsky_appview", serviceEndpoint: "https://example.com" }],
	});
});

it("getTimelineは不正なパラメーターを弾く", async () => {
	const response = await SELF.fetch("https://example.com/xrpc/app.bsky.feed.getTimeline?limit=abc");
	expect(response.status).toBe(400);
});
