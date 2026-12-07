"use client";

import { useEffect, useState } from "react";
import { AiOutlineWhatsApp } from "react-icons/ai";

const WHATSAPP_HREF =
  "https://wa.me/5216141314603?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20impermeabilizaci%C3%B3n.";

export default function WhatsAppFab() {
  const [nearContact, setNearContact] = useState(false);

  useEffect(() => {
    const target = document.getElementById("contacto");
    if (!target) return;

    const observer = new IntersectionObserver(([entry]) => setNearContact(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label="Contactar por WhatsApp al +52 614 131 4603"
      tabIndex={nearContact ? -1 : 0}
      aria-hidden={nearContact}
      className={[
        "fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF5A] text-white shadow-lg shadow-black/25 ring-4 ring-white/70 transition duration-300 hover:scale-105",
        nearContact ? "pointer-events-none opacity-0" : "opacity-100",
      ].join(" ")}
    >
      <AiOutlineWhatsApp className="text-3xl" />
    </a>
  );
}
