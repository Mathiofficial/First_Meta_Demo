
import Image from "next/image";
import Link from "next/link";
import { ProjectsDropdown } from "./ProjectsDropdown";
import { ContactModalTrigger } from "./ContactModalTrigger";
import { withBasePath } from "@/lib/site-paths";
import "./Navbar.css";

const PROJECT_CATEGORIES = [
  { label: "Residential", href: "/projects/residential" },
  { label: "Commercial", href: "/projects/commercial" },
  { label: "Renovation", href: "/projects/renovation" },
];

export default function Navbar() {
  return (
    <header className="fm-navbar">
      <a
        href={withBasePath("/#home")}
        className="fm-navbar-brand"
        aria-label="Firstmeta home"
      >
        <Image
          src={withBasePath("/media/firstmeta-logo.jpg")}
          alt=""
          width={38}
          height={38}
          className="fm-navbar-brand-logo"
        />
        <span className="fm-navbar-logo">FIRSTMETA™</span>
      </a>

      <nav className="fm-navbar-links">
        <a href={withBasePath("/#home")}>Home</a>
        <a href={withBasePath("/#about")}>About</a>
        <a href={withBasePath("/#services")}>Services</a>
        <a href={withBasePath("/#software")}>Software</a>
        <ProjectsDropdown categories={PROJECT_CATEGORIES} />
        <ContactModalTrigger className="fm-projects-trigger">
          Contact
        </ContactModalTrigger>
      </nav>

      <details className="fm-mobile-menu">
        <summary>Menu</summary>
        <div className="fm-mobile-menu-panel">
          <a href={withBasePath("/#home")}>Home</a>
          <a href={withBasePath("/#about")}>About</a>
          <a href={withBasePath("/#services")}>Services</a>
          <a href={withBasePath("/#software")}>Software</a>
          <p>Projects</p>
          {PROJECT_CATEGORIES.map((category) => (
            <Link key={category.href} href={category.href}>
              {category.label}
            </Link>
          ))}
          <ContactModalTrigger className="fm-mobile-menu-contact">
            Contact
          </ContactModalTrigger>
        </div>
      </details>

      <ContactModalTrigger className="fm-navbar-cta">
        Get a Quote
      </ContactModalTrigger>
    </header>
  );
}
