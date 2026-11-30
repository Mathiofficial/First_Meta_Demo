"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ContactModalTrigger } from "./ContactModalTrigger";
import { withBasePath } from "@/lib/site-paths";

interface ProjectCategoryLink {
  label: string;
  href: string;
}

interface MobileMenuProps {
  categories: ProjectCategoryLink[];
}

export function MobileMenu({ categories }: MobileMenuProps) {
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        if (menuRef.current) menuRef.current.open = false;
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menuRef.current?.open) return;
      menuRef.current.open = false;
      menuRef.current.querySelector("summary")?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <details
      ref={menuRef}
      className="fm-mobile-menu"
      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          closeMenu();
        }
      }}
    >
      <summary>Menu</summary>
      <div
        className="fm-mobile-menu-panel"
        onClick={(event) => {
          if (
            event.target instanceof Element &&
            event.target.closest("a, button")
          ) {
            closeMenu();
          }
        }}
      >
        <a href={withBasePath("/#home")}>Home</a>
        <a href={withBasePath("/#about")}>About</a>
        <a href={withBasePath("/#services")}>Services</a>
        <a href={withBasePath("/#software")}>Software</a>
        <p>Projects</p>
        {categories.map((category) => (
          <Link key={category.href} href={category.href}>
            {category.label}
          </Link>
        ))}
        <ContactModalTrigger className="fm-mobile-menu-contact">
          Contact
        </ContactModalTrigger>
      </div>
    </details>
  );
}
