import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

const HTML_BLOCK_PATTERN = /<\/?(div|p|h[1-6]|ul|ol|li|iframe|section|article|table|blockquote|figure|img|span)\b/i;

// sanitize-html is pure JS (htmlparser2). isomorphic-dompurify was used before,
// but it pulls in jsdom, which fails to load in Vercel functions
// (ERR_REQUIRE_ESM) and took every blog post down with a 500.
const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
        "img", "iframe", "figure", "figcaption", "section", "article",
        "h1", "h2", "span", "video", "source",
    ]),
    allowedAttributes: {
        // Old posts are Tailwind-styled HTML, so class must survive.
        "*": ["class", "id"],
        a: ["href", "name", "target", "rel", "title"],
        img: ["src", "srcset", "alt", "title", "width", "height", "loading"],
        iframe: ["src", "width", "height", "title", "allow", "allowfullscreen", "frameborder"],
        video: ["src", "controls", "poster", "width", "height"],
        source: ["src", "type"],
        td: ["colspan", "rowspan"],
        th: ["colspan", "rowspan", "scope"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    // Only YouTube embeds: arbitrary third-party iframes are dropped.
    allowedIframeHostnames: ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com"],
    allowIframeRelativeUrls: false,
    transformTags: {
        a: (tagName, attribs) =>
            attribs.target === "_blank"
                ? { tagName, attribs: { ...attribs, rel: "noopener noreferrer" } }
                : { tagName, attribs },
    },
};

/**
 * Older blog posts were authored as raw HTML (Tailwind-styled sections,
 * embedded YouTube iframes) and injected as-is. Newer ones are written as
 * Markdown in the admin editor's plain textarea. Detect which one we've got —
 * running already-HTML content through a Markdown parser corrupts it — then
 * always sanitize, since this is the only place post.content reaches the DOM.
 */
export function renderPostContent(content: string): string {
    const looksLikeHtml = HTML_BLOCK_PATTERN.test(content);
    // Markdown posts have no classes of their own; wrap them so globals.css
    // can style them (.md-content) without touching the hand-styled HTML posts.
    const html = looksLikeHtml
        ? content
        : `<div class="md-content">${marked.parse(content, { async: false }) as string}</div>`;

    return sanitizeHtml(html, SANITIZE_OPTIONS);
}
