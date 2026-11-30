"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/icons";

const sections = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "A Perene" },
  { id: "mudas", label: "Mudas" },
  { id: "assistencia", label: "Assistência" },
  { id: "blog", label: "Blog" },
  { id: "contato", label: "Contato" },
] as const;

function subscribeToLocation(listener: () => void) {
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

function readActiveSection() {
  const fragment = window.location.hash.slice(1);
  if (!fragment) return "inicio";
  return document.getElementById(fragment)?.closest("section[id]")?.id ?? fragment;
}

function readInitialSection() {
  return "inicio";
}

export function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const activeSection = useSyncExternalStore(subscribeToLocation, readActiveSection, readInitialSection);

  useEffect(() => {
    if (!menuOpen) return;

    const mobileLayout = window.matchMedia("(max-width: 790px)");
    const closeOnResize = () => setMenuOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggle.current?.focus();
      }
    };

    mobileLayout.addEventListener("change", closeOnResize);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      mobileLayout.removeEventListener("change", closeOnResize);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <button
        ref={menuToggle}
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="navegacao"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <Icon name="menu" className="menu-open" />
        <Icon name="close" className="menu-close" />
      </button>
      <nav className="main-nav" id="navegacao" aria-label="Menu principal">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}
