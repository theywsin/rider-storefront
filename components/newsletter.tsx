"use client";

import { useState, type FormEvent } from "react";
import { Button } from "./button";

export function Newsletter() {
  const [feedback, setFeedback] = useState<"invalid" | "unavailable" | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem("email") as HTMLInputElement;

    if (!input.validity.valid) {
      setFeedback("invalid");
      input.focus();
      return;
    }
    setFeedback("unavailable");
  }

  return (
    <section id="newsletter" className="shell newsletter" aria-labelledby="newsletter-title">
      <div>
        <h2 id="newsletter-title">از مسیرهای تازه باخبر شو!</h2>
        <p>راهنماهای دوچرخه‌سواری و خبرهای فروشگاه Rider</p>
      </div>
      <form onSubmit={submit} noValidate>
        <label htmlFor="newsletter-email">آدرس ایمیل</label>
        <div className="newsletter-fields">
          <input
            id="newsletter-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
            dir="ltr"
            aria-invalid={feedback === "invalid"}
            aria-describedby="newsletter-feedback"
            onChange={() => setFeedback(null)}
          />
          <Button type="submit">عضویت در خبرنامه</Button>
        </div>
        <p id="newsletter-feedback" className="newsletter-feedback" role="status">
          {feedback === "invalid" && "یک آدرس ایمیل معتبر وارد کنید."}
          {feedback === "unavailable" && "عضویت در خبرنامه فعلاً در دسترس نیست."}
        </p>
      </form>
    </section>
  );
}
