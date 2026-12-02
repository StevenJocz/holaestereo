import sanitizeHtml from "sanitize-html";

export type VideoSource = { kind: "youtube" | "file" | "social"; url: string };

const YOUTUBE_HOSTS = ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com"];
const SITE_HOSTS = ["www.holaestereo.com", "holaestereo.com"];
const SOCIAL_HOSTS = ["www.facebook.com", "facebook.com", "www.instagram.com", "instagram.com"];

/** Solo acepta fuentes conocidas; nunca incrustamos HTML arbitrario. */
export function extractVideo(html: string): VideoSource | null {
  let result: VideoSource | null = null;
  sanitizeHtml(html, {
    allowedTags: ["iframe", "video", "source", "a"],
    allowedAttributes: { iframe: ["src"], video: ["src"], source: ["src"], a: ["href"] },
    transformTags: {
      "*": (tag, attrs) => {
        const raw = tag === "a" ? attrs.href : attrs.src;
        if (!result && raw) {
          try {
            const local = raw.startsWith("/media/");
            const url = new URL(raw, "https://www.holaestereo.com");
            if (url.protocol === "https:") {
              const id = url.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{11})\/?$/)?.[1];
              if (tag === "iframe" && YOUTUBE_HOSTS.includes(url.hostname) && id)
                result = { kind: "youtube", url: `https://www.youtube-nocookie.com/embed/${id}` };
              else if (
                ["video", "source"].includes(tag) &&
                SITE_HOSTS.includes(url.hostname) &&
                (url.pathname.startsWith("/wp-content/uploads/") || local) &&
                /\.mp4$/i.test(url.pathname)
              )
                result = { kind: "file", url: local ? url.pathname : url.href };
              else if (
                tag === "a" &&
                SOCIAL_HOSTS.includes(url.hostname) &&
                (/\/videos?\//.test(url.pathname) || /\/p\//.test(url.pathname))
              )
                result = { kind: "social", url: url.href };
            }
          } catch {
            /* Dirección inválida. */
          }
        }
        return { tagName: tag, attribs: attrs };
      },
    },
  });
  return result;
}
