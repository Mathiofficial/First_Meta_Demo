"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { OPEN_CONTACT_MODAL_EVENT } from "./contact-modal-events";

export function ContactInquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [wantsUpdates, setWantsUpdates] = useState(false);
  const [status, setStatus] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const openModal = () => {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setStatus("");
      setIsOpen(true);
    };

    window.addEventListener(OPEN_CONTACT_MODAL_EVENT, openModal);
    return () =>
      window.removeEventListener(OPEN_CONTACT_MODAL_EVENT, openModal);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Email updates: ${wantsUpdates ? "Yes" : "No"}`,
      "",
      "Message:",
      message,
    ].join("\n");
    const mailto = `mailto:info@firstmetainfra.com?subject=${encodeURIComponent(
      "Website enquiry — Firstmeta Infrastructure",
    )}&body=${encodeURIComponent(body)}`;

    setStatus(
      "Your email app should open with the enquiry. Please send it from there.",
    );
    window.location.href = mailto;
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-3 sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="max-h-[calc(100dvh-24px)] w-full max-w-[450px] overflow-y-auto bg-white text-[#292929] shadow-2xl"
      >
        <header className="flex items-center justify-between bg-[#e6e6e6] px-6 py-4">
          <h2 id="contact-modal-title" className="text-xl font-medium">
            Firstmeta Infrastructure
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close enquiry form"
            onClick={() => setIsOpen(false)}
            className="rounded p-1 text-[#333] transition-colors hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="px-6 pb-5 pt-6">
          <p className="mb-6 text-sm leading-6 text-[#1d5e9d]">
            Hi! Let us know how we can help and we&apos;ll respond shortly.
          </p>

          <div className="space-y-3.5">
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              placeholder="Name*"
              aria-label="Name"
              className="min-h-12 w-full border border-transparent bg-[#f3f3f3] px-3.5 text-sm outline-none transition focus:border-[#9bbfe0] focus:bg-white focus:ring-2 focus:ring-[#d9e8f5]"
            />
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="Email*"
              aria-label="Email"
              className="min-h-12 w-full border border-transparent bg-[#f3f3f3] px-3.5 text-sm outline-none transition focus:border-[#9bbfe0] focus:bg-white focus:ring-2 focus:ring-[#d9e8f5]"
            />
            <textarea
              name="message"
              required
              placeholder="How can we help?*"
              aria-label="How can we help?"
              className="min-h-[104px] w-full resize-y border border-transparent bg-[#f3f3f3] px-3.5 py-3 text-sm outline-none transition focus:border-[#9bbfe0] focus:bg-white focus:ring-2 focus:ring-[#d9e8f5]"
            />
          </div>

          <label className="mt-7 flex cursor-pointer items-start gap-2.5 text-sm leading-5 text-[#555]">
            <input
              type="checkbox"
              checked={wantsUpdates}
              onChange={(event) => setWantsUpdates(event.target.checked)}
              className="mt-0.5 size-4 shrink-0 accent-[#101828]"
            />
            <span>
              Sign up to receive email updates, announcements, and more.
            </span>
          </label>

          {status && (
            <p role="status" className="mt-4 text-xs leading-5 text-[#475569]">
              {status}
            </p>
          )}

          <div className="mt-6 flex justify-center">
            <button
              type="submit"
              className="min-h-10 min-w-[105px] bg-black px-7 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#222] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              Send
            </button>
          </div>

          <div className="mt-4 flex justify-center">
            <a
              href="https://api.whatsapp.com/send/?phone=917760487250&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#25d366] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1fb957] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#128c45] focus-visible:ring-offset-2"
            >
              <MessageCircle aria-hidden="true" size={17} />
              WhatsApp Us
            </a>
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-[#777]">
            Sending opens your email app to contact info@firstmetainfra.com.
          </p>
        </form>
      </div>
    </div>
  );
}
