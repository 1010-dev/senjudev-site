import { createRoute } from "honox/factory";
import { Navigation } from "@/components/Navigation";

const GAME_SRC = "/games/senju-afterglow/index.html";

export default createRoute((c) => {
  return c.render(
    <div class="min-h-screen bg-gray-100">
      <Navigation />
      <main class="container mx-auto px-4 py-8">
        <h1 class="text-3xl font-bold mb-2 text-gray-800">千住アフターグロウ</h1>
        <p class="text-gray-600 mb-6">
          夜のドライブ第1話のひとつ前。足立のまちを自由に走り、97地点の撮影を楽しめます。
        </p>
        <div class="bg-white rounded-lg shadow-lg p-4">
          <div class="relative w-full overflow-hidden rounded-md bg-[#0a1424] aspect-[4/3] sm:aspect-video">
            <iframe
              src={GAME_SRC}
              title="千住アフターグロウ"
              class="absolute inset-0 w-full h-full border-0"
              allow="fullscreen; autoplay; gamepad"
              allowfullscreen
              loading="lazy"
            ></iframe>
          </div>
          <div class="mt-4 flex justify-end">
            <a
              href={GAME_SRC}
              target="_blank"
              rel="noopener"
              class="text-blue-600 hover:text-blue-800 font-medium hover:underline"
            >
              全画面で遊ぶ（新しいタブ）
            </a>
          </div>
        </div>
      </main>
    </div>,
    {
      title: "千住アフターグロウ - senju.dev",
      description: "足立のまちを夜にドライブするブラウザゲーム「千住アフターグロウ」。自由走行と97地点の撮影が遊べます。",
      keywords: "千住,北千住,足立区,ゲーム,ドライブ,senju.dev",
      ogTitle: "千住アフターグロウ - senju.dev",
      ogDescription: "足立のまちを夜にドライブするブラウザゲーム「千住アフターグロウ」。自由走行と97地点の撮影が遊べます。",
      canonicalUrl: "https://senju.dev/game"
    }
  );
});
