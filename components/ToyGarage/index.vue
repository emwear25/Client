<template>
  <section class="toy-garage" aria-labelledby="toy-garage-title">
    <div class="toy-garage__inner">
      <div class="toy-garage__media">
        <NuxtLink :to="productLink" class="toy-garage__photo" aria-label="Персонализиран детски гараж с име">
          <img
            src="/img/home/toy-garage.webp"
            srcset="/img/home/toy-garage-800.webp 800w, /img/home/toy-garage.webp 1100w"
            sizes="(min-width: 768px) 50vw, 100vw"
            alt="Персонализиран детски гараж с име – целият комплект: гараж, кола, крик и инструменти"
            width="1100"
            height="1100"
            loading="lazy"
            decoding="async"
          >
        </NuxtLink>
        <img
          class="toy-garage__kit"
          src="/img/home/toy-garage-kit.webp"
          srcset="/img/home/toy-garage-kit-400.webp 400w, /img/home/toy-garage-kit.webp 700w"
          sizes="(min-width: 768px) 20vw, 38vw"
          alt="Дете завива болт на колата с отвертката от комплекта"
          width="700"
          height="700"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="toy-garage__content">
        <p class="toy-garage__eyebrow">Ново · Персонализирани играчки</p>
        <h2 id="toy-garage-title" class="toy-garage__title">
          Гараж с името <span>на малкия майстор</span>
        </h2>
        <p class="toy-garage__text">
          Името на детето стои на табелата над гаража. Вътре има кола, която се разглобява и
          сглобява, крик и инструменти – с истински болтове и гайки, които се завиват с отвертката
          от комплекта.
        </p>

        <ul class="toy-garage__list">
          <li v-for="point in points" :key="point">{{ point }}</li>
        </ul>

        <div class="toy-garage__buy">
          <p class="toy-garage__price">
            {{ price }} <span class="toy-garage__price-note">с името на детето</span>
          </p>
          <NuxtLink :to="productLink" class="toy-garage__cta">
            Виж гаража
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M5 12h14M12 5l7 7-7 7"
                stroke="currentColor"
                stroke-width="2"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Home page feature for the personalised toy garage.
// The price is shown here as text: update it together with the product price.
const productLink = "/products/personaliziran-detski-garazh-s-ime";
const price = "52,99 €";

const points = [
  "Развива фината моторика и въображението",
  "Сглобява се заедно по илюстрирани инструкции",
  "Изработва се по поръчка във Варна",
];
</script>

<style scoped lang="scss">
@use "~/assets/styles/colors" as *;
@use "~/assets/styles/breakpoints" as *;

.toy-garage {
  background: $color-linen;
  padding: 3.5rem 1rem;

  @include up(md) {
    padding: 5rem 2rem;
  }

  &__inner {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    gap: 2.5rem;
    align-items: center;

    @include up(md) {
      grid-template-columns: 1.05fr 1fr;
      gap: 4rem;
    }
  }

  &__media {
    position: relative;
    padding: 0 1.5rem 1.5rem 0;
  }

  &__photo {
    display: block;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 18px 40px $shadow-med;

    img {
      display: block;
      width: 100%;
      height: auto;
      transition: transform 0.6s ease;
    }

    &:hover img {
      transform: scale(1.03);
    }
  }

  &__kit {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 38%;
    height: auto;
    border-radius: 14px;
    border: 5px solid $color-linen;
    box-shadow: 0 10px 24px $shadow-med;
  }

  &__eyebrow {
    margin: 0 0 0.75rem;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: $color-slate;
  }

  &__title {
    font-family: "Outfit", sans-serif;
    font-size: 2rem;
    font-weight: 700;
    line-height: 1.15;
    color: $brand-ink;
    margin: 0 0 1rem;

    @include up(md) {
      font-size: 2.75rem;
    }

    span {
      display: block;
      font-weight: 300;
      color: $brand-text;
    }
  }

  &__text {
    font-size: 1.05rem;
    line-height: 1.7;
    color: $text-primary;
    margin: 0 0 1.25rem;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0 0 2rem;

    li {
      position: relative;
      padding-left: 1.5rem;
      margin-bottom: 0.5rem;
      line-height: 1.5;
      color: $text-primary;

      &::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0.5em;
        width: 0.55rem;
        height: 0.55rem;
        border-radius: 50%;
        background: $brand;
      }
    }
  }

  &__buy {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.25rem 2rem;
  }

  &__price {
    margin: 0;
    font-family: "Outfit", sans-serif;
    font-size: 2rem;
    font-weight: 700;
    line-height: 1.1;
    color: $brand-ink;
  }

  &__price-note {
    display: block;
    font-family: inherit;
    font-size: 0.85rem;
    font-weight: 400;
    color: $color-slate;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.9rem 1.75rem;
    border-radius: 999px;
    background: $brand-ink;
    color: $color-white;
    font-weight: 600;
    text-decoration: none;
    transition:
      background 0.25s ease,
      transform 0.25s ease;

    svg {
      width: 1.1rem;
      height: 1.1rem;
      transition: transform 0.25s ease;
    }

    &:hover {
      background: #3d4b37;
      transform: translateY(-2px);

      svg {
        transform: translateX(3px);
      }
    }
  }
}
</style>
