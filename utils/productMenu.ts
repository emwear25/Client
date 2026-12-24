// Shared, curated product menu used by both the desktop mega-menu (HeaderNav)
// and the mobile menu (MobileMenu). Not API-driven, so it stays consistent,
// excludes empty categories, and renders without the backend.

import { CHRISTMAS_SHOP_OPEN } from "./seasons";

export interface ProductMenuItem {
  label: string;
  to: string;
  image: string;
}

export interface ProductMenuGroup {
  title: string;
  items: ProductMenuItem[];
}

const christmasGroup: ProductMenuGroup = {
  title: "Коледа",
  items: [
    {
      label: "Коледни орнаменти",
      to: "/category/personalizirani-koledni-ornamenti",
      image:
        "https://res.cloudinary.com/dynggmi04/image/upload/f_auto,q_auto,c_fill,w_240,h_240/v1795000279/emwear/products/szpyxn4iel56guzvrqwq.png",
    },
  ],
};

export const productMenuGroups: ProductMenuGroup[] = [
  ...(CHRISTMAS_SHOP_OPEN ? [christmasGroup] : []),
  {
    title: "Кръщене",
    items: [
      { label: "Всичко за кръщене", to: "/category/krashtene", image: "/img/menu/krashtene-2.jpg" },
    ],
  },
  {
    title: "Раници",
    items: [
      { label: "Детски раници", to: "/category/kids-bags", image: "/img/menu/kids-bags.jpg" },
    ],
  },
  {
    title: "Баня и сън",
    items: [
      { label: "Детски халати", to: "/category/kid-bathrobes", image: "/img/menu/bathrobes.jpg" },
      { label: "Кърпи за лице", to: "/category/personalizirani-kurpi-za-lice", image: "/img/menu/face-towels.jpg" },
      { label: "Кърпи с ушички", to: "/category/kids-towels", image: "/img/menu/kids-towels.jpg" },
      { label: "Муселинови одеяла", to: "/category/kids-blankets", image: "/img/menu/blankets.jpg" },
    ],
  },
  {
    title: "Аксесоари и подаръци",
    items: [
      { label: "Ключодържатели", to: "/category/keychains", image: "/img/menu/keychains.jpg" },
      { label: "Играчки с име", to: "/category/personalizirani-igrachki", image: "/img/menu/toys-garage.jpg" },
      { label: "Плюшени играчки", to: "/category/personalizirani-plusheni-igrachki", image: "/img/menu/plush-toys.jpg" },
      { label: "Гергефи", to: "/category/personalizirani-gergefi", image: "/img/menu/gergefi.jpg" },
    ],
  },
];
