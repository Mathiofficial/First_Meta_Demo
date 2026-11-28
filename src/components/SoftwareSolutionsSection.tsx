"use client";

import { Code2, Layers3, Monitor } from "lucide-react";
import { CardStack, type CardStackItem } from "./ui/card-stack";

const SOLUTIONS: CardStackItem[] = [
  {
    icon: Monitor,
    category: "Custom business logic",
    title: "Enterprise Software",
    description:
      "We build robust, scalable enterprise applications that streamline complex business processes and enhance operational efficiency through automation and data-driven insights.",
    href: "#contact",
  },
  {
    icon: Layers3,
    category: "Strategic transformation",
    title: "Digital Solutions",
    description:
      "From cloud-native architecture to IoT integration, we provide end-to-end digital solutions that help businesses adapt and thrive in an increasingly connected world.",
    href: "#contact",
  },
  {
    icon: Code2,
    category: "Web & mobile ecosystems",
    title: "Modern Development",
    description:
      "Our expert developers create high-performance web and mobile applications with a focus on seamless user experiences, modern UI/UX, and future-proof technologies.",
    href: "#contact",
  },
];

export function SoftwareSolutionsSection() {
  return (
    <section
      id="software"
      aria-label="Software, solutions, and development services"
      className="overflow-hidden border-b border-[#1f2b40]/10 bg-[#fafaf9] py-8 text-[#111827] sm:py-12"
    >
      <CardStack
        items={SOLUTIONS}
        ariaLabel="Software, solutions, and development cards"
      />
    </section>
  );
}
