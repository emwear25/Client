/**
 * Christmas ornaments: open only before Christmas.
 *
 * To open them again next year:
 *   1. set CHRISTMAS_SHOP_OPEN to true and deploy;
 *   2. in the server repo run `node scripts/christmasOrnaments.js on`
 *      (switches the category and its products on in the database).
 * To close: false + `node scripts/christmasOrnaments.js off`.
 */
export const CHRISTMAS_SHOP_OPEN = false;
