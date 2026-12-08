"use client";

import { useEffect, useState } from "react";
import { accessoryCategories, type AccessoryCategory, type Product } from "../data/storefront";
import { Button } from "./button";
import { ProductCard } from "./product-card";

type Filter = "all" | AccessoryCategory;

const formatCount = new Intl.NumberFormat("fa-IR");

export function AccessoryCatalog({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState<Filter>("all");

  useEffect(() => {
    function syncLocation() {
      const hash = window.location.hash;
      if (hash === "#accessories") setSelected("all");
      const category = accessoryCategories.find(({ id }) => hash === `#accessories-${id}`);
      if (category) setSelected(category.id);
    }
    syncLocation();
    window.addEventListener("hashchange", syncLocation);
    return () => window.removeEventListener("hashchange", syncLocation);
  }, []);

  const visibleProducts = selected === "all" ? products : products.filter((product) => product.category === selected);

  return (
    <section id="accessories" className="shell home-section" aria-labelledby="accessories-title">
      <h2 id="accessories-title" className="section-title">محصولات رایدر</h2>
      <p className="section-description">قطعات، لوازم ایمنی و ابزار دوچرخه‌سواری</p>
      <div className="catalog-filters" role="group" aria-label="فیلتر دسته‌بندی محصولات">
        {[{ id: "all", label: "همهٔ محصولات" } as const, ...accessoryCategories].map(({ id, label }) => (
          <Button
            key={id}
            id={id === "all" ? undefined : `accessories-${id}`}
            type="button"
            variant="ghost"
            className="filter-button"
            aria-pressed={selected === id}
            aria-controls="accessory-results"
            onClick={() => setSelected(id)}
          >
            {label}
          </Button>
        ))}
      </div>
      <p className="sr-only" role="status">{formatCount.format(visibleProducts.length)} محصول</p>
      <ul id="accessory-results" className="product-grid">
        {visibleProducts.map((product) => <li key={product.id}><ProductCard product={product} /></li>)}
      </ul>
    </section>
  );
}
