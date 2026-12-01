"use client";

import { gsap } from "gsap";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_ALL, NAV_PRIMARY, NAV_SECONDARY, STATION } from "@/lib/site";
import { LivePlayer } from "./LivePlayer";
import { getLenis } from "./SmoothScroll";
import { REVEAL, SplitChars } from "./SplitReveal";

/** En la referencia la cabecera baja 8 px menos que el alto de la barra de anuncio. */
const ANNOUNCEMENT_OVERLAP = 8;
const DRAWER = { clip: 1.2, linkGap: 0.07, toggle: 0.6 } as const;

/**
 * Cabecera fija en dos capas, como la referencia: la barra (logo y botones) y
 * el menú, que va en blanco con `mix-blend-mode: difference` para leerse sobre
 * cualquier fondo. En móvil el menú pasa a un panel a pantalla completa.
 */
export function Header({ streamUrl }: { streamUrl?: string }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  // La cabecera queda debajo de la barra de anuncio y sube con el scroll hasta 0.
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const bar = document.querySelector("[data-announcement-bar]");
      const bottom = bar ? bar.getBoundingClientRect().bottom : 0;
      root.style.setProperty("--header-offset", `${Math.max(0, bottom - ANNOUNCEMENT_OVERLAP)}px`);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  const close = useCallback(() => {
    const drawer = drawerRef.current;
    if (drawer?.dataset.state === "open") drawer.dataset.state = "closing";
    setOpen(false);
  }, []);

  // Animación del panel móvil: se descubre de arriba abajo y cada enlace entra letra por letra.
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const links = Array.from(drawer.querySelectorAll(".drawer__link"));
    const timeline = gsap.timeline();

    if (open) {
      getLenis()?.stop();
      if (!reduced) {
        timeline.fromTo(
          drawer,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: DRAWER.clip, ease: "power3.out", clearProps: "clipPath" },
          0,
        );
        links.forEach((link, i) => {
          timeline.fromTo(
            link.querySelectorAll(".split__char"),
            { scaleY: 0, transformOrigin: "50% 100%" },
            {
              scaleY: 1,
              duration: REVEAL.duration,
              stagger: REVEAL.stagger,
              ease: REVEAL.ease,
              clearProps: "transform,transformOrigin",
            },
            i * DRAWER.linkGap,
          );
        });
      }
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        timeline.kill();
      };
    }

    getLenis()?.start();
    if (!reduced && drawer.dataset.state === "closing") {
      timeline.fromTo(
        drawer,
        { clipPath: "inset(0% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.6,
          ease: "power2.inOut",
          onComplete: () => {
            drawer.dataset.state = "closed";
            gsap.set(drawer, { clearProps: "clipPath" });
          },
        },
      );
    } else {
      drawer.dataset.state = "closed";
    }
    return () => {
      timeline.kill();
    };
  }, [open, close]);

  const toggle = () => {
    if (open) {
      close();
      return;
    }
    const drawer = drawerRef.current;
    if (drawer) drawer.dataset.state = "open";
    setOpen(true);
  };

  return (
    <>
      <div className="site-header" data-open={open ? "true" : undefined}>
        <Link href="/" className="site-header__logo" aria-label={`${STATION.name}, inicio`} onClick={close}>
          {/* El logo de la emisora es un PNG pequeño (54 × 30): se pinta a su tamaño dentro del círculo. */}
          <span className="site-header__logo-image" aria-hidden="true" />
        </Link>
        <div className="site-header__actions">
          <LivePlayer streamUrl={streamUrl} />
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-drawer"
            onClick={toggle}
          >
            <span className="menu-toggle__label">{open ? "" : "Menú"}</span>
            <svg className="menu-toggle__close" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </svg>
            <span className="visually-hidden">{open ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
      </div>

      <nav className="site-nav" aria-label="Principal">
        <ul className="site-nav__group">
          {NAV_PRIMARY.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="site-nav__link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="site-nav__group">
          {NAV_SECONDARY.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="site-nav__link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div
        ref={drawerRef}
        id="site-drawer"
        className="drawer"
        data-state="closed"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        inert={!open}
        data-lenis-prevent=""
      >
        <ul className="drawer__list">
          {NAV_ALL.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="drawer__link" aria-label={link.label} onClick={close}>
                <SplitChars text={link.label} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
