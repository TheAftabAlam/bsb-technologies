"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { demoHref, navigation } from "@/config/navigation";
import { industries } from "@/data/industries";
import { solutions } from "@/data/solutions";

type MenuName = "solutions" | "industries";
const ease = [0.22, 0.8, 0.24, 1] as const;

const menuItems: Record<MenuName, { title: string; href: string }[]> = {
  solutions: solutions.map((item) => ({ title: item.title, href: `/solutions/#${item.slug}` })),
  industries: industries.map((item) => ({ title: item.title, href: `/industries/#${item.slug}` })),
};

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<MenuName | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const isActive = (href: string) => pathname.startsWith(href);
  const closeAll = () => { clearTimeout(timer.current); setMenu(null); setMobile(false); };
  const hover = (name: MenuName | null) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMenu(name), name ? 90 : 220);
  };

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenu(null);
      header.current?.querySelector<HTMLElement>(`[aria-controls="menu-${menu}"]`)?.focus();
    };
    const onOutside = (event: Event) => { if (!header.current?.contains(event.target as Node)) setMenu(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [menu]);

  useEffect(() => {
    if (!mobile) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobile(false);
        toggle.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !header.current) return;
      // Keep keyboard focus inside the open menu.
      const items = [...header.current.querySelectorAll<HTMLElement>("a, button")].filter((item) => item.offsetParent !== null && !item.closest("[inert]"));
      const [first, last] = [items[0], items[items.length - 1]];
      if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => { if (wide.matches) setMobile(false); };
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const linkClass =
    "flex h-(--header) items-center gap-1 transition-colors hover:text-blue-lit aria-expanded:text-blue-lit data-active:text-blue-lit";

  return (
    <header ref={header} className="sticky top-0 z-50 bg-ink">
      <div className="mx-auto flex h-(--header) w-full max-w-(--container) items-center gap-8 px-2.5 min-[1300px]:px-0">
        <Link href="/" aria-label="BSB Technologies home" onClick={closeAll}><Logo /></Link>

        <nav aria-label="Main" className="mr-auto hidden lg:block">
          <ul className="flex gap-6">
            {navigation.map((item) => (
              <li key={item.href} className="relative" onPointerLeave={"menu" in item ? hover(null) : undefined}>
                {"menu" in item ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={menu === item.menu}
                      aria-controls={`menu-${item.menu}`}
                      data-active={isActive(item.href) || undefined}
                      onPointerEnter={hover(item.menu)}
                      onClick={(event) => {
                        clearTimeout(timer.current);
                        // A mouse has already opened it by hovering, so its click shouldn't close it again.
                        setMenu(menu === item.menu && event.detail === 0 ? null : item.menu);
                      }}
                      className={linkClass}
                    >
                      {item.label}
                    </button>
                    <AnimatePresence>
                      {menu === item.menu && (
                        <m.ul
                          id={`menu-${item.menu}`}
                          className="absolute left-0 top-[52px] bg-menu py-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, ease }}
                        >
                          {[...menuItems[item.menu], { title: `All ${item.label.toLowerCase()}`, href: item.href }].map((entry) => (
                            <li key={entry.href}>
                              <Link href={entry.href} onClick={closeAll} className="flex h-10 items-center whitespace-nowrap px-6 transition-colors hover:text-blue-lit">{entry.title}</Link>
                            </li>
                          ))}
                        </m.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link href={item.href} onClick={closeAll} aria-current={isActive(item.href) ? "page" : undefined} data-active={isActive(item.href) || undefined} className={linkClass}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <Link href={demoHref} onClick={closeAll} className="btn btn-primary btn-sm hidden lg:inline-flex">Book a Demo</Link>

        <button
          ref={toggle}
          type="button"
          className="-mr-2 ml-auto grid size-11 place-items-center lg:hidden"
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => setMobile((value) => !value)}
        >
          {mobile ? <X aria-hidden="true" className="size-7" strokeWidth={1.6} /> : <Menu aria-hidden="true" className="size-7" strokeWidth={1.6} />}
        </button>
      </div>

      <AnimatePresence>
        {mobile && (
          <m.nav
            key="mobile"
            id="mobile-menu"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full h-[calc(100dvh-var(--header))] overflow-y-auto bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease }}
          >
            <ul className="space-y-5 px-6 pb-6 pt-11">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeAll} aria-current={isActive(item.href) ? "page" : undefined} className="block py-1 font-medium">{item.label}</Link>
                  {"menu" in item && (
                    <ul className="mt-1 pl-4">
                      {menuItems[item.menu].map((entry) => (
                        <li key={entry.href}><Link href={entry.href} onClick={closeAll} className="block py-1.5 text-[#8e8e8e] transition-colors hover:text-white">{entry.title}</Link></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li className="pt-2"><Link href={demoHref} onClick={closeAll} className="btn btn-primary btn-lg w-full">Book a Demo</Link></li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
