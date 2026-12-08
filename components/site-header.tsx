"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Bike, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "./button";

function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = isDark ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("rider-theme", theme);
  } catch {
    // The current theme still works when persistent storage is unavailable.
  }
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-layout">
        <Link href="/" className="brand" aria-label="رایدر، صفحهٔ اصلی">
          <span className="brand-mark"><Bike size={23} aria-hidden="true" /></span>
          <span className="wordmark" dir="ltr">RIDER<span>.</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="منوی اصلی">
          <Link href="/" aria-current="page">خانه</Link>
          <a href="#bicycles">دوچرخه‌ها</a>
        </nav>
        <div className="header-actions">
          <Button type="button" size="icon" variant="ghost" onClick={toggleTheme} aria-label="تغییر تم روشن و تیره">
            <Moon className="moon-icon size-5" aria-hidden="true" />
            <Sun className="sun-icon size-5" aria-hidden="true" />
          </Button>
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <Button type="button" size="icon" variant="ghost" className="mobile-trigger" aria-label="باز کردن منو">
                <Menu size={22} aria-hidden="true" />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay" />
              <Dialog.Content className="menu-panel" dir="rtl">
                <div className="menu-heading">
                  <Dialog.Title>منوی رایدر</Dialog.Title>
                  <Dialog.Close asChild>
                    <Button type="button" size="icon" variant="ghost" aria-label="بستن منو">
                      <X size={22} aria-hidden="true" />
                    </Button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">پیوندهای فروشگاه رایدر</Dialog.Description>
                <nav aria-label="منوی موبایل">
                  <Dialog.Close asChild><Link href="/" aria-current="page">خانه</Link></Dialog.Close>
                  <Dialog.Close asChild><a href="#bicycles">دوچرخه‌ها</a></Dialog.Close>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
