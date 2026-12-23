<template>
  <nav v-if="pages > 1" class="catalog-pagination" aria-label="Страници с продукти">
    <NuxtLink
      v-for="n in pages"
      :key="n"
      :to="n === 1 ? base : `${base}/page/${n}`"
      class="catalog-pagination__link"
      :class="{ 'catalog-pagination__link--current': n === page }"
      :aria-current="n === page ? 'page' : undefined"
      :aria-label="`Страница ${n}`"
      :prefetch="false"
    >
      {{ n }}
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  /** Listing address without the page part, e.g. /category/kids-bags */
  base: string;
  page: number;
  pages: number;
}>();
</script>

<style lang="scss" scoped>
@use "@/assets/styles/colors" as *;

.catalog-pagination {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  padding: 0 0 3rem;

  &__link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    height: 44px;
    border: 1px solid $border-base;
    border-radius: 999px;
    color: $brand-ink;
    font-size: 0.9375rem;
    text-decoration: none;

    &:hover {
      border-color: $brand;
    }

    &--current {
      background: $brand-ink;
      border-color: $brand-ink;
      color: #fff;
    }
  }
}
</style>
