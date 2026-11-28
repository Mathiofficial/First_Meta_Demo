"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { OPEN_PROJECTS_DROPDOWN_EVENT } from "./project-dropdown-events";

interface ProjectCategoryLink {
  label: string;
  href: string;
}

interface ProjectsDropdownProps {
  categories: ProjectCategoryLink[];
}

export function ProjectsDropdown({ categories }: ProjectsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const openDropdown = () => {
      setIsOpen(true);
      triggerRef.current?.focus();
    };

    window.addEventListener(OPEN_PROJECTS_DROPDOWN_EVENT, openDropdown);
    return () =>
      window.removeEventListener(OPEN_PROJECTS_DROPDOWN_EVENT, openDropdown);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !dropdownRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div
      ref={dropdownRef}
      className="fm-projects-dropdown"
      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="fm-projects-trigger"
        aria-expanded={isOpen}
        aria-controls="fm-projects-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        Projects
        <ChevronDown
          aria-hidden="true"
          size={14}
          className={isOpen ? "rotate-180" : ""}
        />
      </button>
      {isOpen && (
        <div id="fm-projects-menu" className="fm-projects-menu">
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              onClick={() => setIsOpen(false)}
            >
              {category.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
