"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

// Tune these values to change the deck spread, rotation, and spring feel.
const FAN_CONFIG = {
  cardWidth: 310,
  cardHeight: 420,
  fanOffset: 200,
  fanRotation: 12,
  fanArc: 18,
  stackOffset: 24,
  stackPeek: 9,
  stackRotation: 5,
  hoverLift: -16,
  hoverScale: 1.05,
  neighborShift: 12,
  stagger: 0.04,
  spring: { type: "spring", stiffness: 260, damping: 22 },
} as const;

export interface CardStackItem {
  icon: LucideIcon;
  category?: string;
  title: string;
  description: string;
  href?: string;
}

interface CardStackProps {
  items: CardStackItem[];
  ariaLabel?: string;
}

interface CardMotionData {
  index: number;
  centerIndex: number;
  activeIndex: number;
  hoveredIndex: number | null;
  reduceMotion: boolean;
}

const cardVariants: Variants = {
  stacked: (data: CardMotionData) => {
    const distance = data.index - data.activeIndex;

    return {
      x: distance * FAN_CONFIG.stackOffset,
      y: distance * FAN_CONFIG.stackPeek,
      rotate: data.reduceMotion ? 0 : distance * FAN_CONFIG.stackRotation,
      scale: 1,
      zIndex: 100 - Math.abs(distance) * 10,
    };
  },
  fanned: (data: CardMotionData) => {
    const distance = data.index - data.centerIndex;
    const neighborShift =
      data.hoveredIndex !== null && data.index !== data.hoveredIndex
        ? Math.sign(data.index - data.hoveredIndex) *
          FAN_CONFIG.neighborShift
        : 0;

    return {
      x: distance * FAN_CONFIG.fanOffset + neighborShift,
      y: data.reduceMotion
        ? 0
        : Math.abs(distance) * FAN_CONFIG.fanArc -
          (distance === 0 ? FAN_CONFIG.fanArc / 2 : 0),
      rotate: data.reduceMotion ? 0 : distance * FAN_CONFIG.fanRotation,
      scale: 1,
      zIndex: 100 - Math.abs(distance) * 10,
    };
  },
  hovered: (data: CardMotionData) => {
    const distance = data.index - data.centerIndex;

    return {
      x: distance * FAN_CONFIG.fanOffset,
      y: data.reduceMotion ? 0 : FAN_CONFIG.hoverLift,
      rotate: 0,
      scale: data.reduceMotion ? 1 : FAN_CONFIG.hoverScale,
      zIndex: 200,
    };
  },
  mobile: (data: CardMotionData) => {
    const isActive = data.index === data.activeIndex;

    return {
      x: 0,
      y: 0,
      rotate: 0,
      scale: isActive ? 1 : 0.98,
      opacity: isActive ? 1 : 0,
      zIndex: isActive ? 200 : 0,
    };
  },
};

export function CardStack({
  items,
  ariaLabel = "Interactive card deck",
}: CardStackProps) {
  const centerIndex = Math.floor(items.length / 2);
  const [activeIndex, setActiveIndex] = useState(centerIndex);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [deckHovered, setDeckHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());
  const cardButtons = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    const mobileMedia = window.matchMedia("(max-width: 767px)");
    const updateLayout = () => {
      setIsDesktop(desktopMedia.matches);
      setIsMobile(mobileMedia.matches);
    };

    updateLayout();
    desktopMedia.addEventListener("change", updateLayout);
    mobileMedia.addEventListener("change", updateLayout);
    return () => {
      desktopMedia.removeEventListener("change", updateLayout);
      mobileMedia.removeEventListener("change", updateLayout);
    };
  }, []);

  useEffect(() => {
    setActiveIndex(centerIndex);
    setHoveredIndex(null);
    setFocusedIndex(null);
    cardButtons.current.length = items.length;
  }, [centerIndex, items.length]);

  if (items.length === 0) return null;

  const expanded = isDesktop && (deckHovered || hasFocus);
  const visualActiveIndex =
    hoveredIndex ??
    focusedIndex ??
    (expanded ? centerIndex : activeIndex ?? centerIndex);
  const transition = reduceMotion
    ? { type: "tween" as const, duration: 0.15 }
    : FAN_CONFIG.spring;

  const selectCard = (index: number) => {
    setActiveIndex(index);
    if (!isDesktop) setFocusedIndex(null);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();

    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + items.length) % items.length;
    setActiveIndex(nextIndex);
    setFocusedIndex(nextIndex);
    setHasFocus(true);
    cardButtons.current[nextIndex]?.focus();
  };

  return (
    <div
      className="w-full"
      onMouseEnter={() => {
        if (isDesktop) setDeckHovered(true);
      }}
      onMouseLeave={() => {
        setDeckHovered(false);
        setHoveredIndex(null);
        if (isDesktop && !hasFocus) setActiveIndex(centerIndex);
      }}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (
          !(nextTarget instanceof Node) ||
          !event.currentTarget.contains(nextTarget)
        ) {
          setHasFocus(false);
          setFocusedIndex(null);
          if (isDesktop) setActiveIndex(centerIndex);
        }
      }}
    >
      <div
        className="relative mx-auto h-[480px] w-full max-w-[900px] [perspective:1400px]"
        role="group"
        aria-label={ariaLabel}
      >
        {items.map((item, index) => {
          const Icon = item.icon;
          const isActive = index === visualActiveIndex;
          const isHovered = isDesktop && hoveredIndex === index;
          const motionState = isMobile
            ? "mobile"
            : isHovered
              ? "hovered"
              : expanded
                ? "fanned"
                : "stacked";
          const motionData: CardMotionData = {
            index,
            centerIndex,
            activeIndex: visualActiveIndex,
            hoveredIndex,
            reduceMotion,
          };
          const theme = isActive
            ? "border-slate-200 bg-white text-slate-950"
            : "border-slate-700 bg-slate-900 text-white";
          const descriptionColor = isActive
            ? "text-slate-600"
            : "text-slate-300";
          const iconPanel = isActive ? "bg-slate-50" : "bg-white/[0.06]";
          const arrowStyle = isActive
            ? "bg-slate-950 text-white hover:bg-slate-800"
            : "bg-white/10 text-slate-300 hover:bg-white/20";

          return (
            <div
              key={item.title}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                zIndex: isHovered
                  ? 300
                  : isActive
                    ? 200
                    : 100 - Math.abs(index - visualActiveIndex),
                pointerEvents: isMobile && !isActive ? "none" : undefined,
              }}
            >
              <motion.article
                layout
                aria-hidden={isMobile && !isActive}
                custom={motionData}
                variants={cardVariants}
                initial="stacked"
                animate={motionState}
                transition={{
                  ...transition,
                  delay: expanded ? FAN_CONFIG.stagger * index : 0,
                }}
                onMouseEnter={() => {
                  if (!isDesktop) return;
                  setActiveIndex(index);
                  setHoveredIndex(index);
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocusCapture={() => {
                  setActiveIndex(index);
                  setFocusedIndex(index);
                }}
                className={`relative overflow-hidden rounded-2xl border shadow-xl ${theme} [box-shadow:0_24px_64px_rgba(15,23,42,0.2),inset_0_1px_0_rgba(255,255,255,0.75)]`}
                style={{
                  width: `min(84vw, ${FAN_CONFIG.cardWidth}px)`,
                  height: FAN_CONFIG.cardHeight,
                }}
              >
                <button
                  ref={(element) => {
                    cardButtons.current[index] = element;
                  }}
                  type="button"
                  aria-label={`Select ${item.title}`}
                  aria-pressed={activeIndex === index}
                  tabIndex={isMobile && !isActive ? -1 : undefined}
                  onClick={() => selectCard(index)}
                  onFocus={() => {
                    setActiveIndex(index);
                    setFocusedIndex(index);
                  }}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className="flex h-full w-full cursor-pointer flex-col p-5 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-gold"
                >
                  <div
                    className={`mb-4 flex h-[84px] shrink-0 items-center justify-center rounded-xl ${iconPanel}`}
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-gold/10 text-gold">
                      <Icon aria-hidden="true" size={28} strokeWidth={2} />
                    </span>
                  </div>
                  <span
                    className={`mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                      isActive ? "text-gold" : "text-amber-200"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {item.category ?? "COMPANY PILLAR"}
                  </span>
                  <h3 className="mb-2 text-[22px] font-semibold leading-tight">
                    {item.title}
                  </h3>
                  <p className={`text-[13px] leading-[1.55] ${descriptionColor}`}>
                    {item.description}
                  </p>
                </button>

                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.82, y: 4 }
                      }
                      animate={
                        reduceMotion
                          ? { opacity: 1 }
                          : { opacity: 1, scale: 1, y: 0 }
                      }
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.82, y: 4 }
                      }
                      transition={reduceMotion ? { duration: 0.1 } : transition}
                      className="pointer-events-none absolute left-7 top-7 z-10 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold text-slate-950"
                    >
                      Learn more ↗
                    </motion.span>
                  )}
                </AnimatePresence>

                {item.href ? (
                  <motion.a
                    href={item.href}
                    aria-label={`Learn more about ${item.title}`}
                    tabIndex={isMobile && !isActive ? -1 : undefined}
                    whileHover={reduceMotion ? undefined : { scale: 1.06 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                    transition={transition}
                    className={`absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold ${arrowStyle}`}
                  >
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </motion.a>
                ) : (
                  <motion.button
                    type="button"
                    aria-label={`Learn more about ${item.title}`}
                    tabIndex={isMobile && !isActive ? -1 : undefined}
                    onClick={() => selectCard(index)}
                    whileHover={reduceMotion ? undefined : { scale: 1.06 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                    transition={transition}
                    className={`absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold ${arrowStyle}`}
                  >
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </motion.button>
                )}
              </motion.article>
            </div>
          );
        })}
      </div>
      {isMobile && (
        <div
          className="mx-auto mt-3 flex max-w-[360px] justify-center gap-2"
          role="group"
          aria-label="Choose an expertise card"
        >
          {items.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show card ${index + 1}: ${item.title}`}
              aria-pressed={activeIndex === index}
              onClick={() => selectCard(index)}
              className={`min-h-11 min-w-11 rounded-full border px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                activeIndex === index
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-300 bg-white text-slate-700"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
