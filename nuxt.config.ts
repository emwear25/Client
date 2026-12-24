import { CHRISTMAS_SHOP_OPEN } from "./utils/seasons";
// https://nuxt.com/docs/api/configuration/nuxt-config
const agentCatalogHeaders = {
  "Content-Type": "application/ai-catalog+json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=3600",
};

export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",

  // Completely disable devtools to prevent localStorage SSR errors
  devtools: false,

  // Disable Vue DevTools integration

  modules: [
    "@nuxt/eslint",
    "@nuxt/icon",
    "@nuxt/image",
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "nuxt-gtag",
    "@nuxtjs/sitemap",
  ],

  // Google Analytics Configuration
  // GDPR: the gtag.js script is NOT loaded until the visitor accepts
  // analytics cookies (see composables/useCookieConsent.ts).
  // Google Consent Mode v2 defaults everything to "denied".
  gtag: {
    id: process.env.NUXT_PUBLIC_GTAG_ID,
    initMode: "manual",
    initCommands: [
      [
        "consent",
        "default",
        {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          wait_for_update: 500,
        },
      ],
    ],
  },

  // Sitemap Configuration - E-commerce Best Practices
  // Uses sitemap index with separate sitemaps for products, categories, pages, blog
  site: {
    url: process.env.NUXT_PUBLIC_FRONTEND_URL || "https://www.emwear.bg",
  },
  sitemap: {
    // Enable sitemap index with multiple sub-sitemaps
    sitemaps: {
      // Static pages sitemap
      pages: {
        sources: ["/api/__sitemap__/pages"],
        defaults: {
          changefreq: "monthly",
          priority: 0.7,
        },
      },
      // Products sitemap with images
      products: {
        sources: ["/api/__sitemap__/products"],
        defaults: {
          changefreq: "weekly",
          priority: 0.8,
        },
      },
      // Categories/Collections sitemap
      collections: {
        sources: ["/api/__sitemap__/categories"],
        defaults: {
          changefreq: "weekly",
          priority: 0.7,
        },
      },
      // Blog articles sitemap
      blog: {
        sources: ["/api/__sitemap__/blog"],
        defaults: {
          changefreq: "monthly",
          priority: 0.6,
        },
      },
    },
    excludeAppSources: true,
  },

  // SEO Configuration
  app: {
    head: {
      htmlAttrs: {
        lang: "bg",
      },
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "emWear - Персонализирани детски изделия с бродерия",
      titleTemplate: "%s | emWear",
      meta: [
        {
          name: "description",
          content:
            "Детски халати, раници и кърпи с бродирано име. Ръчно персонализирани в България. Бърза изработка до 48 часа. Безплатна доставка над €80!",
        },
        {
          name: "format-detection",
          content: "telephone=no",
        },
        {
          // WebMCP origin trial token. Public by design and valid only for
          // https://www.emwear.bg; expires 2027-05-25
          "http-equiv": "origin-trial",
          content:
            process.env.WEBMCP_ORIGIN_TRIAL_TOKEN ||
            "AhnRCW0Pf7DizhAwPdA2oFiIub4PfQU5LtFXpYrr8a+dHTuUPEWIdZ9vtEtdxGlkA9FYpBnFSVE/fH9Bq/H6wAIAAABNeyJvcmlnaW4iOiJodHRwczovL3d3dy5lbXdlYXIuYmc6NDQzIiwiZmVhdHVyZSI6IldlYk1DUCIsImV4cGlyeSI6MTgxMTIwMzIwMH0=",
        },
        {
          name: "google-site-verification",
          content: "sHIs7mS_DUrEeMcB8eEyoKtupqBx-m1G8MrW67zKl4U",
        },
        {
          property: "og:site_name",
          content: "emWear",
        },
        {
          property: "og:locale",
          content: "bg_BG",
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:site",
          content: "@emwear",
        },
        {
          name: "facebook-domain-verification",
          content: "6hxpk71iufv6pwh7sxcxk2wm5dt26e",
        },
        {
          property: "fb:app_id",
          content: "1363872864704654", // Your Facebook Pixel ID
        },
      ],
      link: [
        // Note: Canonical links are set per-page dynamically, not globally
        // See product/category/blog pages for canonical implementation
        // The hero and product photos come from Cloudinary
        { rel: "preconnect", href: "https://res.cloudinary.com" },
        // Agentic Resource Discovery: tells AI agents where our catalogue is.
        // /.well-known/ard.json must stay an exact copy of this file
        { rel: "ai-catalog", href: "/.well-known/ai-catalog.json" },
        // Preload critical fonts (discovered late via CSS otherwise)
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/fonts/Roboto-Regular.woff2",
          crossorigin: "anonymous",
        },
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/fonts/Roboto-Medium.woff2",
          crossorigin: "anonymous",
        },
        // Favicons
        {
          rel: "icon",
          type: "image/x-icon",
          href: "/favicon.ico",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/favicon-16x16.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/favicon-32x32.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/apple-touch-icon.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "192x192",
          href: "/android-chrome-192x192.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "512x512",
          href: "/android-chrome-512x512.png",
        },
        // NOTE: hreflang/canonical are emitted per page by composables/useSEO.ts.
        // A global hreflang here pointed EVERY page at the homepage.
      ],
    },
  },

  // Image optimization configuration for ecommerce
  image: {
    // Custom provider: Cloudinary URLs are resized/optimised by Cloudinary
    // (f_auto,q_auto,w_*); local files are served as-is. The previous
    // "ipx" provider passed Cloudinary URLs through untouched (~800 KB PNGs).
    provider: "emwear",
    providers: {
      emwear: {
        provider: "~/providers/emwear.ts",
      },
    },
    // 1x + 2x srcset for fixed-size images (sharp on retina screens)
    densities: [1, 2],
    // Quality settings
    quality: 80,
    format: ["webp"],
    // Screen sizes for responsive images
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
    // Default modifiers
    modifiers: {
      quality: 80,
      format: "webp",
    },
    // Presets for different use cases
    presets: {
      // Product card thumbnail (grid view)
      productCard: {
        modifiers: {
          format: "webp",
          quality: 75,
          width: 400,
          height: 400,
        },
      },
      // Product detail page main image
      productDetail: {
        modifiers: {
          format: "webp",
          quality: 85,
          width: 800,
          height: 800,
        },
      },
      // Product thumbnail (gallery)
      productThumb: {
        modifiers: {
          format: "webp",
          quality: 70,
          width: 100,
          height: 100,
        },
      },
    },
  },

  icon: {
    serverBundle: {
      collections: ["mdi"],
    },
    clientBundle: {
      icons: [
        // Header icons
        "mdi:heart-outline",
        "mdi:cart-outline",
        "mdi:account-outline",
        "mdi:menu",
        "mdi:close",
        "mdi:package-variant",
        "mdi:logout",
        // FeatureHighlights icons (homepage)
        "mdi:alphabetical-variant",
        "mdi:cog",
        "mdi:truck-fast",
        "mdi:gift-outline",
        // Testimonials/Reviews
        "mdi:star",
        "mdi:star-outline",
        "mdi:format-quote-open",
        "mdi:check-decagram",
        // Contact page
        "mdi:phone",
        "mdi:email",
        // Footer
        "mdi:facebook",
        "mdi:instagram",
        // Newsletter
        "mdi:email-heart-outline",
        "mdi:email-outline",
        "mdi:arrow-right",
        // Category grid
        "mdi:backpack",
        "mdi:bathtub-outline",
        "mdi:tshirt-crew",
      ],
    },
  },

  css: ["~/assets/styles/main.scss"],

  // Disable Vue DevTools integration
  vite: {
    vue: {
      script: {
        defineModel: true,
        propsDestructure: true,
      },
    },
    optimizeDeps: {
      include: ["markdown-it", "dompurify"],
    },
  },

  // Proxy API requests to backend server
  nitro: {
    devProxy: {
      "/api": {
        target: process.env.NUXT_PUBLIC_API_BASE || "http://localhost:3030",
        changeOrigin: true,
        cookieDomainRewrite: "localhost",
        // Forward cookies for Google OAuth
        headers: {
          "Access-Control-Allow-Credentials": "true",
        },
      },
    },
    compressPublicAssets: true,
    minify: true,
    prerender: {
      crawlLinks: true,
      routes: ["/", "/products", "/about", "/contact"],
      // Listing pages 2+ stay on ISR; prerendering them would also freeze
      // every product they link to until the next deploy
      ignore: [/\/page\/\d+/],
      failOnError: false, // Don't fail build on 404s during prerendering
    },
  },

  // Runtime config for API base URL
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "http://localhost:3030",
      frontendUrl: process.env.NUXT_PUBLIC_FRONTEND_URL || "http://localhost:3000",
      // PostHog project API key is public by design (it only allows sending events)
      posthogKey: process.env.NUXT_PUBLIC_POSTHOG_KEY || "phc_ptfWuTjgthhXdKGJfxFEY6a789o2EKcQPdNcfbDDvfYE",
      posthogHost: process.env.NUXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com",
      gtagId: process.env.NUXT_PUBLIC_GTAG_ID || "",
      // Christmas mode: "auto" shows decorations only in the holiday season
      // (December - January 6). Set NUXT_PUBLIC_CHRISTMAS_MODE=true/false
      // in .env to force decorations on or off.
      christmasMode: process.env.NUXT_PUBLIC_CHRISTMAS_MODE || "auto",
    },
  },

  // Performance optimizations for SEO
  experimental: {
    payloadExtraction: false, // Faster page loads
  },

  // SEO and performance
  routeRules: {
    // Off season the ornaments page leads to the Christmas gifts page (temporary, so Google keeps it)
    ...(CHRISTMAS_SHOP_OPEN
      ? {}
      : {
          "/category/personalizirani-koledni-ornamenti": {
            redirect: { to: "/podaratsi/koledni-podaratsi-s-ime", statusCode: 302 },
          },
        }),
    // Static pages - pre-render for better SEO (shorter cache for faster updates)
    "/": { prerender: true, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/about": { prerender: true, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/contact": { prerender: true, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/blog": { ssr: true, isr: 300, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }, // SSR for dynamic blog content
    "/blog/**": { ssr: true, isr: 300, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }, // Individual blog posts
    "/privacy-policy": { prerender: true, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/terms": { prerender: true, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/shipping": { prerender: true, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/products": { prerender: true, isr: 300, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }, // ISR with 5 min cache
    // Dynamic product pages - SSR for SEO (shorter cache)
    "/products/**": { ssr: true, isr: 300, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/category/**": { ssr: true, isr: 300, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/podaratsi": { ssr: true, isr: 3600, headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    "/ranitsi/**": { ssr: true, isr: 300, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    "/podaratsi/**": { ssr: true, isr: 300, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    // Public files for AI agents, readable from any origin
    "/.well-known/ai-catalog.json": { headers: agentCatalogHeaders },
    "/.well-known/ard.json": { headers: agentCatalogHeaders },
    "/skills/**": {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    },
    // File names carry no hash: long but not immutable
    "/fonts/**": { headers: { "Cache-Control": "public, max-age=2592000, stale-while-revalidate=86400" } },
    // Private pages - no cache + noindex for search engines
    "/checkout": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/checkout/**": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/cart": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/profile": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/profile/**": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/profile-edit": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/orders": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/orders/**": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/login": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/register": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/favorites": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
    "/order-success": { prerender: false, headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "X-Robots-Tag": "noindex, nofollow" } },
  },
});
