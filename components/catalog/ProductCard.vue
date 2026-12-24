<template>
  <article class="product-card">
    <NuxtLink :to="productUrl" class="product-card__media">
      <NuxtImg
        :src="product.images?.[0]?.url || '/img/placeholder.png'"
        :alt="product.name"
        class="product-card__img"
        format="webp"
        quality="75"
        width="400"
        height="400"
        sizes="50vw md:33vw lg:300px"
        loading="lazy"
      />

      <!-- Quick View Button -->
      <button type="button" class="product-card__quick" :aria-label="`Бърз преглед: ${product.name}`" @click.stop.prevent="$emit('quick-view', product)">
        <span class="product-card__quick-text">Бърз Преглед</span>
        <svg
          class="product-card__quick-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>

      <!-- Badges (top-left) -->
      <div v-if="badges.length" class="product-card__badges">
        <span
          v-for="badge in badges"
          :key="badge.key"
          class="product-card__badge"
          :class="`product-card__badge--${badge.key}`"
        >
          {{ badge.label }}
        </span>
      </div>

      <!-- Discount Badge (top-right corner) -->
      <div v-if="isSale" class="product-card__discount">
        <div class="product-card__discount-circle">
          <div class="product-card__discount-text">
            <span class="product-card__discount-value">{{ savePercent }}%</span>
            <span class="product-card__discount-label">OFF</span>
          </div>
        </div>
      </div>

      <!-- Out of Stock Overlay -->
      <div v-if="isOutOfStock" class="product-card__out-of-stock">
        <div class="product-card__out-of-stock-badge">Не е Налично</div>
      </div>
    </NuxtLink>

    <div class="product-card__body">
      <NuxtLink :to="productUrl" class="product-card__title-link">
        <h3 class="product-card__title">{{ product.name }}</h3>
      </NuxtLink>
      <!-- Ratings -->
      <div
        v-if="product.reviewStats && product.reviewStats.totalReviews > 0"
        class="product-card__rating"
      >
        <span class="product-card__stars">
          <span
            v-for="star in 5"
            :key="star"
            class="product-card__star"
            :class="{
              'product-card__star--filled': star <= Math.round(product.reviewStats.averageRating),
            }"
          >
            ★
          </span>
        </span>
        <span class="product-card__rating-text">
          {{ product.reviewStats.averageRating.toFixed(1) }}
          <span class="product-card__rating-count">({{ product.reviewStats.totalReviews }})</span>
        </span>
      </div>
      <!-- Color Swatches -->
      <div v-if="hasColors" class="product-card__colors">
        <div
          v-for="color in productColors"
          :key="getColorKey(color)"
          class="product-card__color-swatch"
          :style="{ background: getColorHexValue(color) }"
          :title="getColorName(color)"
        />
      </div>
      <div class="product-card__price-wrapper">
        <div class="product-card__price">
          <span class="product-card__price-current">{{ isSet ? "от " : "" }}{{ formatPrice(displayPrice) }}</span>
          <span v-if="product.compareAt || product.originalPrice" class="product-card__price-old">
            {{ formatPrice(product.compareAt || product.originalPrice) }}
          </span>
        </div>
        <!-- Heart/Wishlist Icon -->
        <button
          class="product-card__heart"
          :class="{ 'product-card__heart--active': isFav }"
          :title="isFav ? 'Премахни от любими' : 'Добави в любими'"
          @click.stop="toggleFav"
        >
          <svg viewBox="0 0 24 24" class="product-card__heart-icon">
            <path
              :fill="isFav ? 'currentColor' : 'none'"
              stroke="currentColor"
              stroke-width="1.5"
              d="M12.1 20.1s-7.1-4.3-9.1-8.1A5.4 5.4 0 0 1 12 6.2a5.4 5.4 0 0 1 9 5.8c-2 3.8-9 8.1-9 8.1z"
            />
          </svg>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useWishlist } from "~/stores/useWishlist";
import { useCurrency } from "~/composables/useCurrency";

interface ProductImage {
  url: string;
  publicId: string;
}

interface ColorObject {
  name: string;
  hex?: string;
}

interface ProductVariant {
  size: string;
  color: string;
  stock: number;
  reserved?: number;
  price?: number; // Optional variant-specific price
}

interface Product {
  _id: string;
  slug?: string;
  name: string;
  description: string;
  price: number;
  compareAt?: number | null;
  originalPrice?: number | null;
  category: string | { _id: string; name: string };
  images?: ProductImage[];
  stock: number;
  variants?: ProductVariant[];
  customEmbroidery?: boolean;
  createdAt: string;
  sizes?: string[];
  colors?: (string | ColorObject)[];
  embroideryColors?: { name: string; value: string; images?: { url: string }[] }[];
  isActive?: boolean;
  reviewStats?: {
    averageRating: number;
    totalReviews: number;
  };
}

const props = defineProps<{
  product: Product;
}>();

defineEmits<{
  "quick-view": [product: Product];
}>();

const wishlist = useWishlist();

const isFav = computed(() => wishlist.ids.includes(props.product._id));

const toggleFav = () => {
  wishlist.toggle(props.product._id);
};

const badges = computed(() => {
  const arr: Array<{ key: string; label: string }> = [];

  // Don't show sale badge in top-left since we have discount badge in top-right
  if (isNew.value) arr.push({ key: "new", label: "Ново" });
  if (props.product.customEmbroidery) arr.push({ key: "personal", label: "Персонализация" });

  return arr;
});

const isOutOfStock = computed(() => {
  // If product has variants (sizes/colors), calculate total stock from variants
  if (props.product.variants && props.product.variants.length > 0) {
    const totalStock = props.product.variants.reduce((sum, variant) => {
      return sum + (variant.stock || 0);
    }, 0);
    return totalStock <= 0;
  }
  
  // Otherwise check main stock field
  return (props.product.stock || 0) <= 0;
});

const isNew = computed(() => {
  const productDate = new Date(props.product.createdAt);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - productDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays <= 7; // 1 week
});

const isSale = computed(() => {
  const originalPrice = props.product.compareAt || props.product.originalPrice;
  return originalPrice != null && originalPrice > props.product.price;
});

const savePercent = computed(() => {
  // Use compareAt if available, otherwise use originalPrice (from discount system)
  const originalPrice = props.product.compareAt || props.product.originalPrice;
  if (!originalPrice || originalPrice <= props.product.price) return 0;
  return Math.round(100 - (props.product.price / originalPrice) * 100);
});

const { formatMoney } = useCurrency();

const isSet = computed(() => Boolean(setSizeChoices(props.product.sizes)));

// Get display price - use variant prices if available, otherwise base price
const displayPrice = computed(() => {
  if (props.product.variants && props.product.variants.length > 0) {
    // Check if any variants have custom prices
    const variantPrices = props.product.variants
      .filter(v => v.price != null && v.price > 0)
      .map(v => v.price as number);
    
    if (variantPrices.length > 0) {
      // Use the lowest variant price for display
      return Math.min(...variantPrices);
    }
  }
  // Fall back to base product price
  return props.product.price;
});

const formatPrice = (price?: number | null) => {
  if (price == null) return "";
  return formatMoney(price);
};

// Real link (not JS navigation) so crawlers can discover product pages
const productUrl = computed(() => `/products/${props.product.slug || props.product._id}`);

// Color helpers
const hasColors = computed(() => {
  return productColors.value.length > 0;
});

const productColors = computed(() => {
  // White robes and towels sold in several thread colours: show the threads
  const threads = (props.product.embroideryColors || []).filter((c) => c.images?.length);
  if (threads.length > 1) {
    return threads.map((c) => ({ name: c.name, hex: c.value }));
  }
  return props.product.colors || [];
});

const getColorKey = (color: string | ColorObject): string => {
  if (typeof color === "string") {
    return color;
  }
  return color.name || "";
};

const getColorName = (color: string | ColorObject): string => {
  if (typeof color === "string") {
    return color;
  }
  return color.name || "";
};

const getColorHexValue = (color: string | ColorObject | null | undefined): string => {
  const DEFAULT_GREY = "#9CA3AF";

  if (!color) {
    return DEFAULT_GREY;
  }

  const colorName = typeof color === "string" ? color : color?.name;

  if (!colorName || typeof colorName !== "string") {
    if (typeof color === "object" && color?.hex) {
      return color.hex;
    }
    return DEFAULT_GREY;
  }

  const normalizedName = colorName.toLowerCase().trim();

  const colorMap: Record<string, string> = {
    // Bulgarian color names
    червен: "#ef4444",
    червено: "#ef4444",
    син: "#3b82f6",
    синьо: "#3b82f6",
    зелен: "#10b981",
    зелено: "#10b981",
    жълт: "#f59e0b",
    жълто: "#f59e0b",
    бял: "#ffffff",
    бяло: "#ffffff",
    черен: "#000000",
    черно: "#000000",
    розов: "#ec4899",
    розово: "#ec4899",
    сив: "#6b7280",
    коричнев: "#8b4513",
    коричнево: "#8b4513",
    // English color names
    black: "#000000",
    white: "#ffffff",
    red: "#ef4444",
    blue: "#3b82f6",
    green: "#10b981",
    yellow: "#f59e0b",
    purple: "#8b5cf6",
    pink: "#ec4899",
    gray: "#6b7280",
    grey: "#6b7280",
    navy: "#1e40af",
    crew: "#c5a572",
    beige: "#f5f5dc",
    brown: "#8b4513",
  };

  const mappedFromName = colorMap[normalizedName];
  if (mappedFromName) {
    return mappedFromName;
  }

  if (typeof color === "object" && color.hex) {
    const hexValue = color.hex.trim().toLowerCase();
    if (hexValue && hexValue !== DEFAULT_GREY.toLowerCase()) {
      return color.hex;
    }
    return hexValue === DEFAULT_GREY.toLowerCase() ? DEFAULT_GREY : color.hex;
  }

  return DEFAULT_GREY;
};
</script>

<style scoped lang="scss">
@use "~/assets/styles/colors" as *;
@use "~/assets/styles/breakpoints" as *;
@use "~/assets/styles/fonts" as *;

// ═══════════════════════════════════════════════════
// PRODUCT CARD - Moonkie Sharp Corners Design
// ═══════════════════════════════════════════════════

.product-card {
  background: $bg-card;
  overflow: hidden;
  border: 1px solid $border-base;
  transition: all 0.25s ease;
  display: flex;
  flex-direction: column;
  width: 100%;

  &:hover {
    box-shadow: 0 10px 28px rgba(47, 58, 42, 0.1);
    border-color: rgba(185, 198, 170, 0.6);
    transform: translateY(-3px);

    .product-card__img {
      transform: scale(1.04);
    }

    // Show quick view button on hover (desktop only)
    @media (hover: hover) and (pointer: fine) {
      .product-card__quick {
        transform: translateY(0);
        opacity: 1;
      }
    }
  }

  &__media {
    display: block;
    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1; // Square image - same width and height
    background: $bg-page;
    overflow: visible; // Allow discount badge to be visible
    cursor: pointer;
    flex-shrink: 0;
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
  }

  // Heart/Wishlist Icon (bottom-right in body)
  &__heart {
    width: 32px;
    height: 32px;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid $border-base;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: all 0.2s ease;

    &:hover {
      background: $color-white;
      transform: scale(1.1);
    }

    &--active {
      background: $color-white;
      .product-card__heart-icon {
        color: #ef4444;
      }
    }
  }

  &__heart-icon {
    width: 18px;
    height: 18px;
    color: $brand-ink;
    transition: color 0.2s ease;
  }

  // Quick View Button
  &__quick {
    position: absolute;
    z-index: 10;
    cursor: pointer;
    transition: all 0.25s ease;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;

    // Mobile: Small icon button in bottom-right corner
    bottom: 0.75rem;
    right: 0.75rem;
    width: 32px;
    height: 32px;
    background: rgba(255, 255, 255, 0.98);
    color: $brand-ink;
    border: 1.5px solid rgba($brand-ink, 0.15);
    border-radius: 50%;
    box-shadow:
      0 2px 6px rgba(0, 0, 0, 0.12),
      0 1px 2px rgba(0, 0, 0, 0.08);
    opacity: 1;
    transform: scale(1);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);

    // Desktop: Full-width button at bottom (appears on hover)
    @media (hover: hover) and (pointer: fine) {
      left: 0;
      right: 0;
      bottom: 0;
      width: auto;
      height: auto;
      border-radius: 0;
      box-shadow: none;
      background: rgba(255, 255, 255, 0.95);
      border-top: 1px solid $border-base;
      padding: 0.75rem 1rem;
      font-weight: 600;
      font-family: $font-body;
      font-size: 0.8125rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      transform: translateY(100%);
      opacity: 0;
    }

    &:hover {
      background: $brand-ink;
      color: $color-white;
      border-color: $brand-ink;
      box-shadow:
        0 4px 12px rgba($brand-ink, 0.25),
        0 2px 4px rgba(0, 0, 0, 0.1);
      transform: scale(1.08);

      @media (hover: hover) and (pointer: fine) {
        transform: translateY(0);
      }
    }

    &:active {
      transform: scale(0.92);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);

      @media (hover: hover) and (pointer: fine) {
        transform: translateY(0);
      }
    }
  }

  &__quick-text {
    display: none;

    @media (hover: hover) and (pointer: fine) {
      display: inline;
    }
  }

  &__quick-icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    stroke: currentColor;
    stroke-width: 2;
    transition: all 0.2s ease;

    @media (hover: hover) and (pointer: fine) {
      display: none;
    }
  }

  // Badges (top-left) - SHARP CORNERS like Moonkie
  &__badges {
    position: absolute;
    left: 0;
    top: 0;
    display: flex;
    flex-direction: column;
    gap: 0;
    z-index: 5;
  }

  &__badge {
    padding: 6px 12px;
    font-size: 0.6875rem;
    font-weight: 700;
    color: $color-white;
    text-transform: uppercase;
    letter-spacing: 0.05em;

    &--new {
      background: $color-honey;
      color: $brand-ink;
    }

    &--sale {
      background: #dc4f3e;
      color: $color-white;
    }

    &--personal {
      background: $color-sage;
      color: $brand-ink;
    }
  }

  // Discount Badge (top-right corner) - Clean circular design
  &__discount {
    position: absolute;
    top: 0;
    right: 0;
    width: 115px; // Increased by 15%
    height: 115px; // Increased by 15%
    z-index: 10;
    overflow: hidden;
    pointer-events: none;
  }

  &__discount-circle {
    position: absolute;
    top: -57.5px; // Adjusted for 115px size
    right: -57.5px; // Adjusted for 115px size
    width: 115px; // Increased by 15%
    height: 115px; // Increased by 15%
    background: #dc4f3e;
    border-radius: 50%;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
  }

  &__discount-text {
    position: absolute;
    bottom: 15px; // Adjusted as requested
    left: 20px; // Adjusted as requested
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  &__discount-value {
    font-size: 1.25rem;
    font-weight: 900;
    color: $color-white;
    line-height: 1;
    font-family: $font-body;
    display: block;
  }

  &__discount-label {
    font-size: 0.625rem;
    font-weight: 800;
    color: $color-white;
    line-height: 1;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: 2px;
    display: block;
  }

  &__body {
    padding: 16px 12px 14px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  &__price-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: auto;
  }

  &__title-link {
    text-decoration: none;
    color: inherit;
    display: block;
  }

  &__title {
    font-family: $font-heading;
    color: $brand-ink;
    font-size: 0.9375rem;
    margin: 0 0 8px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 2.6em;
    line-height: 1.3;
    font-weight: 400;

    @include up(md) {
      font-size: 1rem;
    }
  }

  &__rating {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0 0 8px;
  }

  &__stars {
    display: flex;
    gap: 2px;
  }

  &__star {
    font-size: 0.875rem;
    color: #d1d5db;
    line-height: 1;

    &--filled {
      color: #fbbf24;
    }
  }

  &__rating-text {
    font-size: 0.8125rem;
    color: $text-secondary;
    font-weight: 500;
  }

  &__rating-count {
    font-weight: 400;
  }

  &__price {
    display: flex;
    gap: 8px;
    align-items: baseline;
    flex-wrap: nowrap;
    flex: 1;
  }

  &__price-current {
    font-weight: 600;
    font-size: 0.9375rem;
    color: $brand-ink;
    white-space: nowrap;

    @include up(md) {
      font-size: 1rem;
    }
  }

  &__price-old {
    color: $text-secondary;
    text-decoration: line-through;
    font-size: 0.8125rem;
    white-space: nowrap;

    @include up(md) {
      font-size: 0.875rem;
    }
  }

  // Color Swatches
  &__colors {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 8px 0;
    flex-wrap: wrap;
  }

  &__color-swatch {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid rgba(0, 0, 0, 0.1);
    flex-shrink: 0;
    cursor: default;
    transition: transform 0.2s ease;

    &:hover {
      transform: scale(1.1);
      border-color: rgba(0, 0, 0, 0.2);
    }
  }

  // Out of Stock Overlay
  &__out-of-stock {
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 15;
  }

  &__out-of-stock-badge {
    background: #c23b2b;
    color: $color-white;
    padding: 12px 24px;
    font-size: 0.875rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}
</style>
