"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#impacto", label: "Valor" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <nav className="sticky top-0 z-30 border-b border-navy-line bg-navy/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 md:px-10">
        <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <Image
            src="/brand/techo2.png"
            alt="Hernández Impermeabilizaciones"
            width={56}
            height={38}
            className="h-[38px] w-14 rounded-[10px] bg-white object-contain p-1"
          />
          <div className="leading-tight">
            <p className="font-display text-lg font-bold text-white">Hernández</p>
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#9DB8E8]">Impermeabilizaciones &amp; Poliuretano</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-semibold text-fog lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contacto"
          className="hidden min-h-[44px] items-center rounded-full bg-brand-orange px-5 text-sm font-bold text-navy transition hover:brightness-105 lg:inline-flex"
        >
          Cotiza ahora
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-border text-white transition hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
        </button>
      </div>

      {isOpen && (
        <div className="space-y-1 border-t border-navy-line bg-navy px-5 py-4 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-xl px-3 py-3 text-base font-semibold text-fog transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setIsOpen(false)}
            className="mt-2 flex min-h-[48px] w-full items-center justify-center rounded-full bg-brand-orange font-bold text-navy"
          >
            Cotiza ahora
          </a>
        </div>
      )}
    </nav>
  );
}
