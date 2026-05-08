import type { MetadataRoute } from "next";

// We WANT to be discoverable in answer engines (ChatGPT search, Claude,
// Perplexity, Gemini, DuckDuckGo via Bing). Local-business discovery is
// shifting from Google-only to AI-mediated. Explicitly allowing the major
// AI crawler user agents here documents intent and future-proofs against
// any inherited rule.
export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    "GPTBot",           // OpenAI / ChatGPT search
    "ClaudeBot",        // Anthropic
    "Claude-Web",
    "PerplexityBot",    // Perplexity
    "Google-Extended",  // Google (Gemini training opt-in)
    "CCBot",            // Common Crawl (powers many LLM datasets)
    "cohere-ai",        // Cohere
    "anthropic-ai",
    "Applebot",         // Apple Intelligence
    "Applebot-Extended",
    "Bingbot",          // Bing → also powers ChatGPT search results
  ];

  return {
    rules: [
      // All conventional crawlers
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/flows"],
      },
      // Explicit AI crawler allowlist (allowed and welcomed)
      ...aiBots.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/", "/_next/", "/flows"],
      })),
    ],
    sitemap: "https://www.the-insurance-center.com/sitemap.xml",
    host: "https://www.the-insurance-center.com",
  };
}
