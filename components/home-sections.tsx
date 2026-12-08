import { DepthSurface } from "./depth-surface";
import Image from "next/image";
import { BadgeCheck, Headphones, ShieldCheck, Truck } from "lucide-react";
import { accessories, articles, bestSellers, collections } from "../data/storefront";
import { AccessoryCatalog } from "./accessory-catalog";
import { Button } from "./button";
import { Newsletter } from "./newsletter";
import { ProductCard } from "./product-card";

const benefits = [
  { icon: Truck, title: "ارسال به سراسر ایران", description: "تحویل سفارش در شهر شما" },
  { icon: BadgeCheck, title: "ضمانت اصالت کالا", description: "اطمینان از اصالت محصول" },
  { icon: Headphones, title: "مشاورهٔ خرید", description: "راهنمای انتخاب دوچرخه و قطعات" },
  { icon: ShieldCheck, title: "خرید مطمئن", description: "اطلاعات شفاف پیش از خرید" },
];

export function HomeSections() {
  return (
    <div className="home-sections">
      <section className="shell benefits" aria-label="مزایای خرید">
        <ul>
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Icon size={26} aria-hidden="true" />
              <div><h2>{title}</h2><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section id="bicycles" className="shell home-section" aria-labelledby="bicycles-title" tabIndex={-1}>
        <h2 id="bicycles-title" className="section-title">پرفروش‌ترین دوچرخه‌ها</h2>
        <p className="section-description">انتخاب‌های محبوب برای مسیرهای شهری و کوهستانی</p>
        <ul className="product-grid">
          {bestSellers.map((product) => <li key={product.id}><ProductCard product={product} /></li>)}
        </ul>
      </section>

      <section className="shell collection-grid" aria-label="دسته‌بندی‌های منتخب">
        {collections.map((collection) => (
          <article className="collection-card" data-color={collection.style} key={collection.category}>
            <div>
              <h2>{collection.title}</h2>
              <p>{collection.description}</p>
              <Button asChild className="collection-link"><a href={`#accessories-${collection.category}`} aria-label={`مشاهدهٔ ${collection.description}`}>مشاهدهٔ محصولات</a></Button>
            </div>
            <DepthSurface className="collection-image" kind="collection"><Image src={collection.image} alt="" fill sizes="(max-width: 640px) 32vw, 220px" /></DepthSurface>
          </article>
        ))}
      </section>

      <section id="rider-story" className="shell rider-story" aria-labelledby="story-title">
        <div className="story-copy">
          <h2 id="story-title">با رایدر تا بی‌نهایت</h2>
          <p>از اولین رکاب تا مسیرهای طولانی، هر سفر با انتخاب راه خودت شروع می‌شود.</p>
          <a href="#journal">مجلهٔ رایدر</a>
        </div>
        <div className="story-image"><Image src="/home/story.webp" alt="" fill sizes="(max-width: 640px) 90vw, 530px" /></div>
      </section>

      <AccessoryCatalog products={accessories} />
      <Newsletter />

      <section id="journal" className="shell home-section" aria-labelledby="journal-title">
        <h2 id="journal-title" className="section-title">مجلهٔ رایدر</h2>
        <p className="section-description">راهنمای خرید و نگهداری دوچرخه</p>
        <div className="journal-grid">
          {articles.map((article) => (
            <article className="journal-card" key={article.id}>
              <div className="journal-image"><Image src={article.image} alt="" fill sizes="(max-width: 640px) 90vw, 260px" /></div>
              <div className="journal-copy">
                <p className="journal-category">{article.category}</p>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <div>
          <p className="wordmark footer-wordmark" dir="ltr">RIDER<span>.</span></p>
          <p>فروشگاه دوچرخه، قطعات و لوازم دوچرخه‌سواری</p>
        </div>
        <nav aria-label="بخش‌های فروشگاه">
          <h2>فروشگاه</h2>
          <a href="#bicycles">دوچرخه‌ها</a>
          <a href="#accessories">قطعات و لوازم</a>
        </nav>
        <nav aria-label="دربارهٔ رایدر">
          <h2>رایدر</h2>
          <a href="#rider-story">داستان رایدر</a>
          <a href="#journal">مجلهٔ رایدر</a>
          <a href="#newsletter">خبرنامه</a>
        </nav>
      </div>
      <p className="shell footer-credit">تمام حقوق برای فروشگاه رایدر محفوظ است.</p>
    </footer>
  );
}
