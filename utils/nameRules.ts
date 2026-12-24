/** Letters that fit on a backpack in one line (owner rule, 2026-12-24) */
export const BAG_NAME_MAX_LETTERS = 10;

/** Longer names on a backpack are accepted; the customer learns that we will get in touch */
export function longBagNameNotice(name: string, isBag: boolean): string {
  const letters = name.match(/[\p{L}\p{N}]/gu)?.length || 0;
  return isBag && letters > BAG_NAME_MAX_LETTERS
    ? `Името е по-дълго от ${BAG_NAME_MAX_LETTERS} букви. Можете да поръчате – ще се свържем с вас за детайлите.`
    : "";
}

/** Bring the first empty required field into view, so the button never seems dead */
export async function focusFirstError(selector: string) {
  await nextTick();
  const field = document.querySelector<HTMLElement>(selector);
  field?.scrollIntoView({ block: "center" });
  field?.focus({ preventScroll: true });
}

interface NameableProduct {
  customEmbroidery?: boolean;
  personalizationMethods?: Array<{ enabled?: boolean }>;
}

/** A product that carries a name must never reach the cart without one */
export const carriesName = (product?: NameableProduct | null): boolean =>
  Boolean(
    product?.customEmbroidery || product?.personalizationMethods?.some((m) => m.enabled !== false),
  );
