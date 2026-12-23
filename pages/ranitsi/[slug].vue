<template>
  <section v-if="page" class="occasion-page">
    <div class="occasion-hero">
      <div class="container">
        <nav class="occasion-hero__crumbs" aria-label="Навигация">
          <NuxtLink to="/">Начало</NuxtLink>
          <span aria-hidden="true">/</span>
          <NuxtLink to="/category/kids-bags">Детски раници</NuxtLink>
        </nav>
        <h1 class="occasion-hero__title">{{ page.h1 }}</h1>
        <p class="occasion-hero__intro">{{ page.intro }}</p>
      </div>
    </div>

    <div class="container">
      <div class="occasion-group">
        <div class="occasion-group__head">
          <h2 class="occasion-group__title">{{ page.label }}</h2>
          <NuxtLink to="/category/kids-bags" class="occasion-group__more">Всички раници →</NuxtLink>
        </div>
        <div class="occasion-grid">
          <CatalogProductCard
            v-for="product in products"
            :key="product._id"
            :product="product"
            @quick-view="openQuickView"
          />
        </div>
      </div>
    </div>

    <SeoContent :sections="page.sections" :faq="page.faq" :related="page.related" />

    <CatalogQuickViewDrawer :open="drawerOpen" :product="activeProduct" @close="drawerOpen = false" />
  </section>
</template>

<script setup lang="ts">
import { useApi } from "~/composables/useApi";
import { usePageSEO } from "~/composables/useSEO";
import { useBreadcrumbs } from "~/composables/useBreadcrumbs";
import { BAG_BY_SLUG } from "~/utils/seoContent";
import SeoContent from "~/components/common/sections/SeoContent.vue";
import type QuickViewDrawer from "~/components/catalog/QuickViewDrawer.vue";

type QuickViewProduct = InstanceType<typeof QuickViewDrawer>["$props"]["product"];

interface BagProduct {
  _id: string;
  slug?: string;
  name: string;
  description: string;
  price: number;
  compareAt?: number | null;
  category: string | { _id: string; name: string };
  images?: Array<{ url: string; publicId: string }>;
  stock: number;
  createdAt: string;
}

const route = useRoute();
const slug = route.params.slug as string;
const page = BAG_BY_SLUG[slug];

if (!page) {
  throw createError({ statusCode: 404, statusMessage: "Страницата не е намерена", fatal: true });
}

const { data: products, error } = await useAsyncData(
  `bags-${slug}`,
  async (): Promise<BagProduct[]> => {
    const api = useApi();
    const categories = await api.get<{ success: boolean; data: Array<{ _id: string; slug: string }> }>(
      "categories?active=true"
    );
    const bags = categories?.data?.find((c) => c.slug === "kids-bags");
    if (!bags) return [];
    const res = await api.get(`products?category=${bags._id}&active=true&page=1&limit=100&sortBy=newest`);
    const all: BagProduct[] = Array.isArray(res?.data) ? res.data : [];
    // Sold-out models are left to the main category
    return all.filter((p) => page.match.test(p.slug || "") && p.stock > 0);
  },
  { default: () => [] }
);

// Never cache an empty page when the API is down
if (error.value) {
  throw createError({ statusCode: 503, statusMessage: "Временен проблем", fatal: true });
}

const drawerOpen = ref(false);
const activeProduct = ref<QuickViewProduct>(null);
const openQuickView = (product: BagProduct) => {
  activeProduct.value = product as unknown as QuickViewProduct;
  drawerOpen.value = true;
};

const path = `/ranitsi/${page.slug}`;

usePageSEO(() => ({
  title: page.title,
  description: page.description,
  image: products.value[0]?.images?.[0]?.url,
  path,
  noindex: products.value.length === 0,
}));

useBreadcrumbs([
  { name: "Начало", url: "/" },
  { name: "Детски раници", url: "/category/kids-bags" },
  { name: page.label, url: path },
]);

useHead(() => ({
  script: products.value.length
    ? [
        {
          key: "ld-collection",
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: page.h1,
            description: page.description,
            url: `https://www.emwear.bg${path}`,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: products.value.length,
              itemListElement: products.value.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `https://www.emwear.bg/products/${p.slug || p._id}`,
                name: p.name,
              })),
            },
          }),
        },
      ]
    : [],
}));
</script>

<style lang="scss" scoped>
@use "@/assets/styles/colors" as *;
@use "@/assets/styles/breakpoints" as *;

.occasion-page {
  min-height: 100vh;
  overflow-x: hidden;
}

.occasion-hero {
  background: $grad-brand-a;
  padding: 2.5rem 0 3rem;
  text-align: center;
  color: $brand-ink;

  @include up(md) {
    padding: 3.5rem 0 4rem;
  }

  &__crumbs {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    margin-bottom: 1rem;
    color: $text-secondary;

    a {
      color: inherit;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  &__title {
    font-family: "Outfit", sans-serif;
    font-size: 2rem;
    font-weight: 700;
    margin: 0 0 1rem;
    line-height: 1.15;

    @include up(md) {
      font-size: 3rem;
    }
  }

  &__intro {
    max-width: 680px;
    margin: 0 auto;
    font-size: 1.05rem;
    line-height: 1.6;
    color: $text-primary;
  }
}

.occasion-group {
  margin-top: 2.5rem;

  &__head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  &__title {
    font-family: "Outfit", sans-serif;
    font-size: 1.4rem;
    font-weight: 600;
    color: $brand-ink;
    margin: 0;

    @include up(md) {
      font-size: 1.75rem;
    }
  }

  &__more {
    flex-shrink: 0;
    color: $brand-ink;
    font-weight: 500;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.occasion-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;

  @include up(md) {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  @include up(lg) {
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
}
</style>
