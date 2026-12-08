import { Button } from "../components/button";
import { HeroImage } from "../components/hero-image";
import { HomeSections, SiteFooter } from "../components/home-sections";
import { SiteHeader } from "../components/site-header";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
      <SiteHeader />
      <main id="main-content">
        <section className="shell hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-category"><span aria-hidden="true" /> همراه تو، در هر مسیر</p>
            <h1 id="hero-title">دوچرخه‌های کورسی</h1>
            <p className="hero-tagline">مسیر تازه‌ات از اینجا شروع می‌شود.</p>
            <p className="hero-description">دوچرخه‌های کورسی با طراحی بی‌نظیر، وزن سبک و عملکرد حرفه‌ای؛ برای لذت بردن از هر رکاب، از خیابان‌های شهر تا جاده‌های دور.</p>
            <div className="hero-actions"><Button asChild><a href="#bicycles">مشاهده و خرید دوچرخه</a></Button><Button asChild variant="ghost"><a href="#rider-story">بیشتر بدانید</a></Button></div>
          </div>
          <HeroImage />
        </section>
        <HomeSections />
      </main>
      <SiteFooter />
    </>
  );
}
