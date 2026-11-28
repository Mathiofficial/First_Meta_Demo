"use client";

import { FileText, Globe, Layers } from "lucide-react";
import { CardStack, type CardStackItem } from "./ui/card-stack";
import "./CompanyPillars.css";

const PILLARS: CardStackItem[] = [
  {
    title: "Our Approach",
    icon: Layers,
    description:
      "At FIRSTMETA INFRASTRUCTURE SOLUTIONS, we take a holistic approach to real estate development, focusing not just on the physical structures we build, but also on the communities we create. We believe that by building better communities, we can create a better future for everyone.",
  },
  {
    title: "Our Expertise",
    icon: FileText,
    description:
      "With decades of experience in the real estate industry, our team of experts has the knowledge and skills to deliver exceptional results. From concept to completion, we are committed to providing a seamless, hassle-free experience that exceeds expectations.",
  },
  {
    title: "Our Impact",
    icon: Globe,
    description:
      "We are proud to have played a role in shaping some of the most vibrant and thriving communities in the region. Our commitment to sustainability, innovation, and social responsibility has allowed us to create lasting value for our clients and the community at large.",
  },
];

export function CompanyPillars() {
  return (
    <section
      id="about"
      className="company-pillars"
      aria-label="Our approach, expertise, and impact"
    >
      <CardStack items={PILLARS} />
    </section>
  );
}