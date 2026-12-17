import { createRoute } from "honox/factory";
import { Navigation } from "@/components/Navigation";
import { GameEmbed } from "@/components/GameEmbed";

const description =
  "足立のまちを夜にドライブするブラウザゲーム「千住アフターグロウ」の前作。自由走行と97地点の撮影が遊べます。";

export default createRoute((c) => {
  return c.render(
    <div class="min-h-screen bg-gray-100">
      <Navigation />
      <GameEmbed
        title="千住アフターグロウ　夜のドライブ第1話のひとつ前"
        lead="足立のまちを自由に走り、97地点の撮影を楽しめます。ここで撮った写真帖は、最新作で読み込めます。"
        src="/games/senju-afterglow/index.html"
        related={{ href: "/game", label: "← 最新作「千住の路地と二つの川」に戻る" }}
      />
    </div>,
    {
      title: "千住アフターグロウ（前作） - senju.dev",
      description,
      keywords: "千住,北千住,足立区,ゲーム,ドライブ,senju.dev",
      ogTitle: "千住アフターグロウ（前作） - senju.dev",
      ogDescription: description,
      canonicalUrl: "https://senju.dev/game/pre-story"
    }
  );
});
