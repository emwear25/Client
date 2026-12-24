<template>
  <nav class="footer-nav">
    <div class="footer-nav__grid">
      <div class="footer-nav__section footer-nav__section--brand">
        <NuxtLink to="/" class="footer-nav__logo-link">
          <img
            src="/logo-dark-300.webp"
            alt="emWear"
            class="footer-nav__logo-img"
            width="150"
            height="75"
            loading="lazy"
          />
        </NuxtLink>
        <p class="footer-nav__desc">Персонализирани подаръци с грижа и стил.</p>

        <!-- Payment Methods -->
        <div class="footer-nav__payments">
          <span class="footer-nav__payments-text">Приемаме:</span>
          <div class="footer-nav__payment-icons">
            <div class="footer-nav__payment-icon" title="VISA">
              <img src="/img/payments/visa.png" alt="VISA" width="40" height="25" loading="lazy" />
            </div>
            <div class="footer-nav__payment-icon" title="Mastercard">
              <img src="/img/payments/card.png" alt="Mastercard" width="40" height="25" loading="lazy" />
            </div>
            <div class="footer-nav__payment-icon" title="Apple Pay">
              <img src="/img/payments/apple-pay.png" alt="Apple Pay" width="40" height="25" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div class="footer-nav__section">
        <h3 class="footer-nav__heading">Колекция</h3>
        <ul class="footer-nav__list">
          <li v-for="link in collectionLinks" :key="link.path" class="footer-nav__item">
            <NuxtLink :to="link.path" class="footer-nav__link">
              {{ link.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>
      <div class="footer-nav__section">
        <h3 class="footer-nav__heading">Компания</h3>
        <ul class="footer-nav__list">
          <li v-for="link in companyLinks" :key="link.path" class="footer-nav__item">
            <NuxtLink :to="link.path" class="footer-nav__link">
              {{ link.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>
      <div class="footer-nav__section">
        <h3 class="footer-nav__heading">Правна информация</h3>
        <ul class="footer-nav__list">
          <li v-for="link in legalLinks" :key="link.path" class="footer-nav__item">
            <NuxtLink :to="link.path" class="footer-nav__link">
              {{ link.name }}
            </NuxtLink>
          </li>
          <li class="footer-nav__item">
            <button
              type="button"
              class="footer-nav__link footer-nav__link--button"
              @click="openSettings"
            >
              Настройки на бисквитките
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { CHRISTMAS_SHOP_OPEN } from "~/utils/seasons";
import { useCookieConsent } from "~/composables/useCookieConsent";

interface NavigationLink {
  name: string;
  path: string;
}

const { openSettings } = useCookieConsent();

const collectionLinks: NavigationLink[] = [
  { name: "Продукти", path: "/products" },
  { name: "Подаръци по повод", path: "/podaratsi" },
  { name: "Кръщене", path: "/category/krashtene" },
  ...(CHRISTMAS_SHOP_OPEN
    ? [{ name: "Коледни подаръци", path: "/podaratsi/koledni-podaratsi-s-ime" }]
    : []),
  { name: "Промоции", path: "/sales" },
  { name: "Блог", path: "/blog" },
];

const companyLinks: NavigationLink[] = [
  { name: "За нас", path: "/about" },
  { name: "Контакти", path: "/contact" },
  { name: "Често Задавани Въпроси", path: "/faq" },
  { name: "Доставка и връщане", path: "/shipping" },
];

const legalLinks: NavigationLink[] = [
  { name: "Политика за поверителност", path: "/privacy-policy" },
  { name: "Общи условия", path: "/terms" },
];
</script>

<style scoped lang="scss">
@use "~/assets/styles/colors" as *;
@use "~/assets/styles/breakpoints" as *;
@use "~/assets/styles/fonts" as *;

.footer-nav {
  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;

    @include up(md) {
      grid-template-columns: 1fr 1fr 1fr;
      gap: 3rem;
    }

    @include up(lg) {
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 4rem;
    }
  }

  &__section {
    &--brand {
      @include up(md) {
        grid-column: 1 / -1;
      }

      @include up(lg) {
        grid-column: auto;
      }
    }
  }

  &__logo-link {
    display: inline-block;
    text-decoration: none;
    margin-bottom: 1rem;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.85;
    }

    &:focus-visible {
      outline: 2px solid $brand;
      outline-offset: 4px;
      border-radius: 4px;
    }
  }

  &__logo-img {
    height: 60px;
    width: auto;
    display: block;
    object-fit: contain;
    filter: brightness(0) invert(1);

    @include up(md) {
      height: 70px;
    }
  }

  &__desc {
    font-family: $font-body;
    font-weight: 400;
    font-size: 1rem;
    color: rgba($color-white, 0.8);
    line-height: 1.7;
    margin: 0;
    max-width: 280px;
    margin-bottom: 2.5rem;
  }

  &__payments {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }

  &__payments-text {
    font-family: $font-body;
    font-weight: 400;
    font-size: 0.875rem;
    color: rgba($color-white, 0.7);
    white-space: nowrap;
  }

  &__payment-icons {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  &__payment-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 33px;
    background: rgba($color-white, 0.1);
    border-radius: 4px;
    padding: 4px;
    transition: transform 0.2s ease;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }

    &:hover {
      transform: scale(1.05);
      background: rgba($color-white, 0.15);
    }
  }

  &__heading {
    font-family: $font-ui;
    font-weight: 500;
    font-size: 12px;
    line-height: 16px;
    color: rgba(185, 198, 170, 0.95);
    margin: 0 0 1.4rem 0;
    text-transform: uppercase;
    letter-spacing: 0.18em;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  &__item {
    // No additional styles needed
  }

  &__link {
    font-family: $font-body;
    font-weight: 400;
    font-size: 16px;
    line-height: 28px;
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: rgb(255, 255, 255);
    }

    &:focus-visible {
      outline: 2px solid $brand;
      outline-offset: 2px;
    }

    &--button {
      background: none;
      border: none;
      padding: 0;
      cursor: pointer;
      text-align: left;
    }
  }
}
</style>
