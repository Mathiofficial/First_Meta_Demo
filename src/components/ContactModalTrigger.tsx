"use client";

import type { ReactNode } from "react";
import { OPEN_CONTACT_MODAL_EVENT } from "./contact-modal-events";

type ContactModalTriggerProps = {
  children: ReactNode;
  className: string;
};

export function ContactModalTrigger({
  children,
  className,
}: ContactModalTriggerProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() =>
        window.dispatchEvent(new Event(OPEN_CONTACT_MODAL_EVENT))
      }
    >
      {children}
    </button>
  );
}
