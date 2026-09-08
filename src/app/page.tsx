import Redesign from "@/components/Redesign";
import { menuByLocation, type MenuItem } from "@/lib/menu-data";

function startingPrice(items: MenuItem[], withSide = false) {
  const prices = items.flatMap((item) =>
    item.sizes
      ? item.sizes.map((size) =>
          withSide ? (size.comboPrice ?? size.price) : size.price,
        )
      : item.price
        ? [withSide ? (item.comboPrice ?? item.price) : item.price]
        : [],
  );
  return (
    "$" +
    Math.min(...prices.map((price) => Number(price.replace("$", "")))).toFixed(
      2,
    )
  );
}

export default function Home() {
  const categories = Object.values(menuByLocation).flat();
  const wings = categories
    .filter((category) => category.id === "chitown-whole-wings")
    .flatMap((category) => category.items);
  // The seafood card advertises baskets with sides, so use combo prices.
  const seafood = categories
    .filter((category) => category.id === "seafood")
    .flatMap((category) => category.items)
    .filter((item) => /^(Catfish|Shrimp|Jumbo Shrimp)/.test(item.name));
  const waffles = categories
    .filter((category) => category.id === "kays-chicken-waffle")
    .flatMap((category) => category.items)
    .filter((item) => item.name !== "Waffle Only");
  return (
    <Redesign
      prices={{
        wings: startingPrice(wings),
        seafood: startingPrice(seafood, true),
        waffles: startingPrice(waffles),
      }}
    />
  );
}
