type GameEmbedProps = {
  title: string;
  lead: string;
  src: string;
  related?: { href: string; label: string };
};

export function GameEmbed({ title, lead, src, related }: GameEmbedProps) {
  return (
    <main class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-2 text-gray-800">{title}</h1>
      <p class="text-gray-600 mb-6">{lead}</p>
      <div class="bg-white rounded-lg shadow-lg p-4">
        <div class="relative w-full overflow-hidden rounded-md bg-[#0a1424] aspect-[4/3] sm:aspect-video">
          <iframe
            src={src}
            title={title}
            class="absolute inset-0 w-full h-full border-0"
            allow="fullscreen; autoplay; gamepad"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
        <div class="mt-4 flex flex-wrap justify-between gap-4">
          {related ? (
            <a href={related.href} class="text-gray-700 hover:text-gray-900 font-medium hover:underline">
              {related.label}
            </a>
          ) : (
            <span />
          )}
          <a
            href={src}
            target="_blank"
            rel="noopener"
            class="text-blue-600 hover:text-blue-800 font-medium hover:underline"
          >
            全画面で遊ぶ（新しいタブ）
          </a>
        </div>
      </div>
    </main>
  );
}
