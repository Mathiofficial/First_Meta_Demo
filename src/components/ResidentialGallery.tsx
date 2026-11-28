import Image from "next/image";
import { withBasePath } from "@/lib/site-paths";

const GALLERY_ITEMS = [
  {
    title: "Living & Dining Room",
    description:
      "Premium vitrified tiles layout with custom light profiles and natural ventilation flow rates.",
    image: "/media/room-lounge.jpg",
    alt: "Warm contemporary living and dining room with large windows",
    imagePosition: "object-center",
  },
  {
    title: "Modern Concept Kitchen",
    description:
      "Equipped with black granite countertops, Carysil sink, and customized power mapping for all appliances.",
    image: "/media/cit-interior-kitchen-N5P-QFbR.jpg",
    alt: "Open-plan kitchen and dining area with natural light",
    imagePosition: "object-left",
  },
  {
    title: "Bespoke Bedroom Suite",
    description:
      "Spacious master bedroom with walnut veneered paneling, private balconies, and Yale premium locks.",
    image: "/media/room-furnished.jpg",
    alt: "Furnished bedroom with a large window and warm wood details",
    imagePosition: "object-center",
  },
] as const;

export function ResidentialGallery() {
  return (
    <section
      aria-labelledby="residential-gallery-title"
      className="bg-white py-[clamp(56px,7vw,96px)] text-[#111827]"
    >
      <div className="site-pad mx-auto max-w-[1000px]">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b58a17]">
            Gallery
          </p>
          <h2
            id="residential-gallery-title"
            className="mt-4 font-serif text-[clamp(30px,2.6vw,40px)] font-semibold leading-[1.08] tracking-[-0.035em]"
          >
            A premium finish, throughout.
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-sm leading-6 text-[#475569] sm:text-[15px] sm:leading-7">
            Clean modern aesthetics, natural custom light profiles, and spacious
            airy layouts.
          </p>
        </header>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {GALLERY_ITEMS.map((item) => (
            <article key={item.title}>
              <div className="relative aspect-[1.54] overflow-hidden rounded-[20px] bg-[#ece9e2]">
                <Image
                  src={withBasePath(item.image)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover ${item.imagePosition}`}
                />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold leading-tight tracking-[-0.025em] text-[#111827] sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#475569]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
