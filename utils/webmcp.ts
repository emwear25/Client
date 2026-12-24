/**
 * WebMCP tools: ready-made actions for AI agents in the browser.
 * https://developer.chrome.com/docs/ai/webmcp
 *
 * Loaded only when the browser supports WebMCP. Agents can search and open
 * products; ordering, payment and login are deliberately not exposed.
 */
import { CHRISTMAS_SHOP_OPEN } from "./seasons";

interface CatalogProduct {
  name: string;
  slug: string;
  price: number;
  description?: string;
  gender?: string;
  stock?: number;
  variants?: Array<{ stock?: number }>;
  category?: { slug?: string; displayName?: string } | null;
}

interface SearchInput {
  query?: string;
  category?: string;
  for?: string;
  max_price?: number;
}

const CATEGORIES: Record<string, string> = {
  "kids-bags": "раници",
  "kid-bathrobes": "халати",
  "kids-towels": "хавлии с качулка",
  "personalizirani-kurpi-za-lice": "кърпи за лице",
  "kids-blankets": "муселинови одеяла",
  keychains: "ключодържатели",
  "personalizirani-igrachki": "играчки",
  "personalizirani-plusheni-igrachki": "плюшени играчки",
  "personalizirani-gergefi": "гергефи",
  krashtene: "кръщене",
  ...(CHRISTMAS_SHOP_OPEN ? { "personalizirani-koledni-ornamenti": "коледни играчки за елха" } : {}),
};

const MAX_RESULTS = 6;
// Words that say nothing about which product is meant
const FILLER = /^(за|със?|на|от|или|име|името|дете|детск.*|персонализ.*|подарък|подаръци|бродир.*)$/;

const inStock = (p: CatalogProduct) =>
  p.variants?.length ? p.variants.some((v) => (v.stock || 0) > 0) : (p.stock || 0) > 0;

const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];

/** Bulgarian inflects word endings ("динозавър" / "динозаври"), so compare stems */
const stem = (word: string) => word.slice(0, Math.max(4, word.length - 2));

function relevance(product: CatalogProduct, stems: string[]): number {
  const title = words(`${product.name} ${product.category?.displayName || ""}`);
  const body = words(product.description || "");
  let score = 0;
  for (const s of stems) {
    if (title.some((w) => w.startsWith(s))) score += 3;
    else if (body.some((w) => w.startsWith(s))) score += 1;
    else return 0;
  }
  return score;
}

export function searchCatalog(products: CatalogProduct[], input: SearchInput) {
  const stems = words(input.query || "")
    .filter((w) => w.length > 1 && !FILLER.test(w))
    .map(stem);

  const found = products
    .filter((p) => !input.category || p.category?.slug === input.category)
    .filter((p) => !input.for || p.gender === input.for || p.gender === "unisex")
    .filter((p) => input.max_price === undefined || p.price <= input.max_price)
    .map((product) => ({ product, score: stems.length ? relevance(product, stems) : 1 }))
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) => Number(inStock(b.product)) - Number(inStock(a.product)) || b.score - a.score,
    );

  return {
    total: found.length,
    products: found.slice(0, MAX_RESULTS).map(({ product }) => ({
      name: product.name,
      price_eur: product.price,
      in_stock: inStock(product),
      slug: product.slug,
    })),
  };
}

function validateSearch(raw: SearchInput | undefined): SearchInput {
  const input = raw || {};
  if (input.category && !CATEGORIES[input.category]) {
    throw new Error(`Unknown category. Use one of: ${Object.keys(CATEGORIES).join(", ")}`);
  }
  if (input.for && !["boy", "girl"].includes(input.for)) {
    throw new Error("'for' must be boy or girl");
  }
  if (input.max_price !== undefined && !(Number(input.max_price) > 0)) {
    throw new Error("'max_price' must be a positive number in euro");
  }
  return {
    query: String(input.query || "").slice(0, 100),
    category: input.category,
    for: input.for,
    max_price: input.max_price === undefined ? undefined : Number(input.max_price),
  };
}

/** Chrome hides the message of a thrown error, so return the reason for the agent to read */
const explainErrors =
  <T>(run: (input: T) => Promise<unknown>) =>
  async (input: T) => {
    try {
      return await run(input);
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Something went wrong" };
    }
  };

export async function registerWebMcpTools(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  modelContext: any,
  deps: {
    fetchPage: (page: number) => Promise<{
      data?: CatalogProduct[];
      pagination?: { pages?: number };
    }>;
    /** Resolves with the path that is open once navigation has finished */
    open: (path: string) => Promise<string>;
  },
) {
  let cache: { at: number; products: Promise<CatalogProduct[]> } | null = null;

  const loadCatalog = async () => {
    const first = await deps.fetchPage(1);
    const rest = await Promise.all(
      Array.from({ length: (first.pagination?.pages || 1) - 1 }, (_, i) => deps.fetchPage(i + 2)),
    );
    return [first, ...rest].flatMap((r) => r.data || []);
  };

  // One download serves all searches for five minutes; a failed one is retried
  const catalog = async () => {
    if (!cache || Date.now() - cache.at > 300_000) cache = { at: Date.now(), products: loadCatalog() };
    try {
      return await cache.products;
    } catch {
      cache = null;
      throw new Error("The catalogue could not be loaded. Try again in a minute.");
    }
  };

  const controller = new AbortController();
  const options = { signal: controller.signal };

  try {
    await modelContext.registerTool(
      {
        name: "search_products",
        description:
          "Search the emWear catalogue of children's gifts personalised with the child's name. Returns up to 6 products with price in euro, availability and slug. Use it when the visitor looks for a product, theme or gift idea.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Theme or product in Bulgarian, e.g. динозаври, космос, зайче",
            },
            category: {
              type: "string",
              description: "Limit to one product type",
              oneOf: Object.entries(CATEGORIES).map(([value, title]) => ({ const: value, title })),
            },
            for: {
              type: "string",
              enum: ["boy", "girl"],
              description: "Designs for a boy or a girl, including unisex ones",
            },
            max_price: { type: "number", description: "Highest price in euro" },
          },
        },
        annotations: { readOnlyHint: true },
        execute: explainErrors(async (raw: SearchInput) => {
          const input = validateSearch(raw);
          return searchCatalog(await catalog(), input);
        }),
      },
      options,
    );

    await modelContext.registerTool(
      {
        name: "open_product",
        description:
          "Open a product page for the visitor, where they enter the name to embroider and order themselves. Use a slug returned by search_products.",
        inputSchema: {
          type: "object",
          properties: {
            slug: { type: "string", description: "Product slug from search_products" },
          },
          required: ["slug"],
        },
        execute: explainErrors(async (raw: { slug?: string }) => {
          const product = (await catalog()).find((p) => p.slug === raw?.slug);
          if (!product) throw new Error("Unknown slug. Call search_products first.");
          const path = `/products/${product.slug}`;
          if ((await deps.open(path)) !== path) throw new Error("The page could not be opened.");
          return { opened: product.name, path };
        }),
      },
      options,
    );
  } catch (error) {
    // All tools or none
    controller.abort();
    throw error;
  }
}
