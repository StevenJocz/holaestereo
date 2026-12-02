import sanitize from "sanitize-html";

const IFRAME_HOSTS = ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com", "www.facebook.com", "www.instagram.com"];

/** Limpia el HTML de WordPress: conserva texto, imágenes, enlaces e iframes de hosts permitidos. */
export function sanitizeHtml(html: string): string {
  return sanitize(html, {
    allowedTags: [
      ...sanitize.defaults.allowedTags,
      "img",
      "figure",
      "figcaption",
      "iframe",
      "video",
      "source",
      "h1",
      "h2",
      "h3",
      "h4",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "srcset", "sizes", "alt", "width", "height", "loading"],
      iframe: ["src", "width", "height", "allow", "allowfullscreen", "title", "loading"],
      video: ["src", "controls", "poster", "preload"],
      source: ["src", "type"],
      "*": ["class"],
    },
    allowedIframeHostnames: IFRAME_HOSTS,
    allowedSchemes: ["http", "https", "mailto", "tel"],
    exclusiveFilter: (frame) => frame.tag === "iframe" && !frame.attribs.src,
    transformTags: { a: sanitize.simpleTransform("a", {}, true) },
  });
}
