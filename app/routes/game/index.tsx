import { createRoute } from "honox/factory";
import { Navigation } from "@/components/Navigation";
import { GameEmbed } from "@/components/GameEmbed";

const description =
  "北千住の路地と荒川・綾瀬川の水辺を歩いて走るブラウザゲーム「千住アフターグロウ 千住の路地と二つの川」。街角さんぽ、川辺さんぽ、加平ICのドライブが遊べます。";

export default createRoute((c) => {
  return c.render(
    <div class="min-h-screen bg-gray-100">
      <Navigation />
      <GameEmbed
        title="千住アフターグロウ　千住の路地と二つの川"
        lead="北千住の路地を歩き、二つの川辺を巡り、加平ICから首都高へ。初回は「画質」を軽量にすると遊びやすくなります。"
        src="/games/adachi-lantern/index.html"
        related={{ href: "/game/pre-story", label: "← 前作「夜のドライブ第1話のひとつ前」を遊ぶ" }}
      />
    </div>,
    {
      title: "千住アフターグロウ - senju.dev",
      description,
      keywords: "千住,北千住,足立区,荒川,綾瀬川,ゲーム,ドライブ,senju.dev",
      ogTitle: "千住アフターグロウ - senju.dev",
      ogDescription: description,
      canonicalUrl: "https://senju.dev/game"
    }
  );
});
