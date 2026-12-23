import { YOUTUBE_CHANNEL_ID } from "astro:env/server";

export interface Video {
  id: string;
  title: string;
  published: string;
}

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };

// Last successful answer of this server instance, used only when a request fails
let lastGood: Video[] = [];

export async function getVideos(limit = 3): Promise<Video[]> {
  try {
    // Public channel feed: no API key needed
    const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(YOUTUBE_CHANNEL_ID)}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(8_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const feed = await response.text();

    return (lastGood = (feed.match(/<entry>[\s\S]*?<\/entry>/g) ?? []).slice(0, limit).flatMap((entry) => {
      const id = entry.match(/<yt:videoId>([\w-]{11})</)?.[1];
      const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
      const published = entry.match(/<published>([^<]+)</)?.[1];
      if (!id || !title || !published) return [];
      return [{ id, published, title: title.replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTITIES[e] ?? e) }];
    }));
  } catch (error) {
    console.warn(`[youtube] could not load videos: ${error}`);
    return lastGood;
  }
}
