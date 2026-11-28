import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/site-paths";

const GRID = [
  {
    src: "/media/room-lounge.jpg",
    alt: "Living room walkthrough",
    caption: "Villa · living room",
    span: "md:col-span-2 md:row-span-2",
    aspect: "aspect-[4/3] md:aspect-auto",
  },
  { src: "/media/hero-360.jpg", alt: "360 view", caption: "Studio · panorama", span: "", aspect: "aspect-video" },
  { src: "/media/room-furnished.jpg", alt: "Furnished bedroom", caption: "Apartment · bedroom", span: "", aspect: "aspect-video" },
  { src: "/media/room-empty.jpg", alt: "Empty room scan", caption: "Office · before", span: "", aspect: "aspect-video" },
  { src: "/media/furnai-room.jpg", alt: "Sofa in room", caption: "Penthouse · living", span: "", aspect: "aspect-video" },
];

export function CommunitySection() {
  return (
    <section id="community" className="site-pad border-t border-white/[0.12] py-[clamp(64px,8vw,120px)]">
      {/* Header */}
      <div className="reveal mb-10 grid gap-4 md:grid-cols-[var(--label)_1fr]">
        <span className="text-xs text-white/30 tracking-widest uppercase pt-1">
          (03) Community
        </span>
        <div>
          <h2
            className="font-heading mb-3 font-semibold leading-[1.05]"
            style={{ fontSize: "clamp(28px, 4vw, 54px)" }}
          >
            See what people built.
          </h2>
          <p className="text-sm text-white/50 max-w-[460px] leading-relaxed">
            Thousands of homes designed with Forma. Browse, search, or share your own.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="reveal grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
        {GRID.map((item) => (
          <figure
            key={item.src}
            className={[
              "relative overflow-hidden rounded-xl bg-white/5 group",
              item.span,
            ].join(" ")}
          >
            <Image
              src={withBasePath(item.src)}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <figcaption className="absolute bottom-0 inset-x-0 p-3 text-xs text-white/70 bg-gradient-to-t from-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* CTAs */}
      <div className="reveal mt-10 flex flex-wrap gap-3">
        <Link
          href="#"
          className="inline-flex h-[46px] items-center rounded-full bg-white px-6 text-sm font-medium text-black transition-opacity hover:opacity-80"
        >
          Explore the community
        </Link>
        <Link
          href="#"
          className="inline-flex h-[46px] items-center rounded-full border border-white/30 px-6 text-sm text-white transition-colors hover:border-white/60"
        >
          Search your building
        </Link>
      </div>
    </section>
  );
}
