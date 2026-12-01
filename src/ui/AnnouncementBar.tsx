"use client";

import { useState } from "react";
import { STATION } from "@/lib/site";

/** Barra negra superior con el lema de la emisora y botón para cerrarla. */
export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="announcement" data-announcement-bar="">
      <p className="announcement__text">
        {STATION.slogan} · {STATION.frequency}
      </p>
      <button type="button" className="announcement__close" onClick={() => setOpen(false)}>
        <svg viewBox="0 0 12 12" width="16" height="16" aria-hidden="true">
          <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" fill="none" />
        </svg>
        <span className="visually-hidden">Cerrar</span>
      </button>
    </div>
  );
}
