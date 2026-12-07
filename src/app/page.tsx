"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    FaCheck,
    FaCheckCircle,
    FaExpand,
    FaLayerGroup,
    FaLeaf,
    FaPaintRoller,
    FaPhoneAlt,
    FaRulerCombined,
    FaShieldAlt,
    FaTimes,
    FaTint,
    FaTools,
} from "react-icons/fa";
import { MdRoofing } from "react-icons/md";
import { AiFillGoogleSquare, AiOutlineFacebook, AiOutlineWhatsApp } from "react-icons/ai";

// AOS
import AOS from "aos";
import "aos/dist/aos.css";

const WHATSAPP_OPTION = {
    label: "+52 614 131 4603",
    href: "https://wa.me/5216141314603?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20impermeabilizaci%C3%B3n.",
};

const valuePoints = [
    {
        title: "Durabilidad garantizada",
        detail:
            "Recubrimientos de alta resistencia a humedad, rayos UV y abrasión para prolongar la vida útil de cubiertas y superficies expuestas.",
        icon: FaShieldAlt,
    },
    {
        title: "Aplicación limpia y rápida",
        detail:
            "Aplicación técnica con equipo especializado para lograr acabados uniformes, seguros y con menor desperdicio de material.",
        icon: FaTools,
    },
];

const benefits = [
    "Elimina gastos innecesarios al detener filtraciones de forma definitiva.",
    "Ahorra energía con un mejor aislamiento térmico en tus espacios.",
    "Evita pérdidas y paros operativos causados por humedad.",
    "Trabajo con mano de obra garantizada por escrito.",
];

const featuredService = {
    title: "Poliuretano",
    detail:
        "Aislamiento y sellado continuo para controlar filtraciones y mejorar el confort térmico. Recomendadas para naves industriales, casa habitación, locales comerciales, negocios y cuartos fríos. Material recomendado para techos, paredes y pisos con superficies planas o curvas.",
};

const services = [
    {
        title: "Papel prefabricado",
        detail:
            "Sistema de instalación eficiente de grosor controlado que brinda impermeabilidad confiable, duradera  y de menor mantenimiento en superficies lisas.",
        icon: FaLayerGroup,
    },
    {
        title: "Aplicación de chapopote",
        detail:
            "Impermeabilización asfáltica de alta adherencia para proteger contra humedad y lluvia. Ideal para superficies lisas.",
        icon: FaTint,
    },
    {
        title: "Pintura elastomérica con malla reforzada",
        detail:
            "Sistema de aplicación de pintura elastomérica con malla reforzada ideal para superficies lisas o curvas",
        icon: FaPaintRoller,
    },
    {
        title: "Mantenimiento preventivo",
        detail:
            "Aplicación de pintura elastomérica para prevenir daños en materiales aplicados como poliuretano, papel prefabricado y chapopote. Recomendado para techos, paredes y pisos con superficies lisas y curvas.",
        icon: MdRoofing,
    },
];

const lastService = {
    title: "Nivelación de techos y lagunas",
    detail:
        "Nivelación de superficies con problemas de caída y encharcamientos. Recomendado para techos de loza y madera.",
};

const tickerItems = [featuredService.title, ...services.map((s) => s.title), lastService.title];

const steps = [
    "Diagnóstico técnico para identificar filtraciones, humedad y puntos críticos.",
    "Medición de superficies.",
    "Entrega de presupuesto claro con recomendación estratégica de materiales para maximizar resultados.",
    "Aprobación del proyecto y solicitud de anticipo para programar e iniciar la obra.",
    "Ejecución del sistema de impermeabilización conforme a especificaciones técnicas.",
    "Entrega final con garantía por escrito y liquidación del presupuesto.",
];

const projectGallery = [
    {
        src: "/trabajos/galeriaPoluretano.jpeg",
        alt: "Aplicación profesional de impermeabilizante en techo",
        label: "Poliuretano",
        className: "sm:col-span-2 h-72 md:h-[400px]",
    },
    {
        src: "/trabajos/galeriaPapel.jpeg",
        alt: "Aplicación de recubrimiento en bodega industrial",
        label: "Papel prefabricado",
        className: "h-72 md:h-[400px]",
    },
    {
        src: "/trabajos/galeriaChapopote.jpeg",
        alt: "Recubrimiento de poliuretano terminado en cubierta",
        label: "Aplicación de chapopote",
        className: "h-64 md:h-[280px]",
    },
    {
        src: "/trabajos/galeriaElastomerica.jpeg",
        alt: "Techo impermeabilizado con acabado blanco reflectivo",
        label: "Pintura elastomérica con malla reforzada",
        className: "h-64 md:h-[280px]",
    },
    {
        src: "/trabajos/galeriaMantenimineto.jpeg",
        alt: "Mantenimiento preventivo",
        label: "Mantenimiento preventivo y sellado",
        className: "h-64 md:h-[280px]",
    },
    {
        src: "/trabajos/galeriaNivelacion.jpeg",
        alt: "Representación de trabajo de impermeabilización en cubierta",
        label: "Nivelación de techos y lagunas",
        className: "sm:col-span-2 lg:col-span-3 h-64 md:h-[320px]",
    },
];

export default function LandingPage() {
    const currentYear = new Date().getFullYear();
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    useEffect(() => {
        if (lightboxIndex === null) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setLightboxIndex(null);
            if (event.key === "ArrowRight") {
                setLightboxIndex((i) => (i === null ? null : (i + 1) % projectGallery.length));
            }
            if (event.key === "ArrowLeft") {
                setLightboxIndex((i) => (i === null ? null : (i - 1 + projectGallery.length) % projectGallery.length));
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [lightboxIndex]);

    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: "ease-out-quart",
            offset: 80,
            once: true,
            mirror: false,
        });
    }, []);

    return (
        <main className="min-h-screen overflow-hidden bg-paper text-navy">
            {/* HERO */}
            <section id="inicio" className="bg-navy pb-20 text-white md:pb-24">
                <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 pt-12 md:px-10 md:pt-14 lg:flex-row lg:items-center">
                    <div className="flex min-w-0 flex-1 flex-col gap-7" data-aos="fade-right">
                        <span className="inline-flex items-center gap-2 self-start rounded-full border border-navy-border px-3.5 py-2 text-[13px] font-semibold text-[#CFE0FF]">
                            <span className="h-2 w-2 rounded-full bg-brand-orange" />
                            Hernández Impermeabilizaciones &amp; Poliuretano
                        </span>
                        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl xl:text-[56px]">
                            Impermeabilizamos superficies con materiales de{" "}
                            <span className="text-brand-orange">la más alta calidad</span> para proteger tu hogar o negocio.
                        </h1>
                        <p className="max-w-xl text-lg leading-relaxed text-fog md:text-[19px]">
                            Eliminamos filtraciones, mejoramos el aislamiento térmico y protegemos tus instalaciones para climas extremos.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <a
                                href="#contacto"
                                className="inline-flex items-center gap-2.5 rounded-full bg-brand-orange px-7 py-4 font-bold text-navy transition hover:-translate-y-0.5 hover:brightness-105"
                            >
                                Agenda una visita
                                <FaPhoneAlt aria-hidden="true" />
                            </a>
                            <a
                                href="#servicios"
                                className="rounded-full border border-[#3A4E78] px-7 py-4 font-semibold text-white transition hover:bg-white/5"
                            >
                                Ver servicios
                            </a>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-navy-line pt-6">
                            <span className="flex items-center gap-2 text-sm text-fog">
                                <FaCheckCircle className="text-brand-orange" aria-hidden="true" />
                                Mano de obra especializada
                            </span>
                            <span className="flex items-center gap-2 text-sm text-fog">
                                <FaLeaf className="text-[#7FB0FF]" aria-hidden="true" />
                                Materiales confiables con alto desempeño
                            </span>
                        </div>
                    </div>

                    <div className="relative h-[460px] min-w-0 flex-1 sm:h-[600px]" data-aos="fade-left">
                        <div className="absolute inset-0 overflow-hidden rounded-[32px] bg-[#1B2A4A] sm:left-[60px]">
                            <Image
                                src="/brand/aplicadorBodega.png"
                                alt="Impermeabilización y pintura en bodega"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute bottom-6 left-4 w-[230px] rounded-[20px] bg-white p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] sm:bottom-12 sm:left-0 sm:w-[250px]">
                            <div className="relative h-36 w-full overflow-hidden rounded-xl sm:h-40">
                                <Image
                                    src="/trabajos/12mayopoluretano.jpeg"
                                    alt="Impermeabilización profesional de techos"
                                    fill
                                    sizes="250px"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <Link
                            href="/seguridad"
                            className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-navy/85 px-3.5 py-2.5 text-[13px] font-semibold text-white backdrop-blur transition hover:bg-navy sm:right-5 sm:top-5"
                        >
                            <FaShieldAlt className="text-brand-orange" aria-hidden="true" />
                            Validación antifraude disponible
                        </Link>
                    </div>
                </div>
            </section>

            {/* TICKER */}
            <div className="overflow-hidden bg-brand-orange py-5 text-navy" aria-hidden="true">
                <div className="animate-marquee flex w-max whitespace-nowrap font-display text-2xl font-bold tracking-tight md:text-[26px]">
                    {[...tickerItems, ...tickerItems].map((item, i) => (
                        <span key={`${item}-${i}`} className="flex items-center">
                            <span className="px-6">{item}</span>
                            <span>✦</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* SERVICIOS */}
            <section id="servicios" className="mx-auto max-w-7xl px-5 pb-24 pt-24 md:px-10 md:pt-28">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-6" data-aos="fade-up">
                    <h2 className="display-heading max-w-2xl text-4xl md:text-[52px]">Nuestros servicios</h2>
                    <p className="max-w-xl text-[17px] leading-relaxed text-muted">
                        Cada proyecto se define según el tipo de superficie, nivel de exposición al clima y objetivo principal del
                        cliente: corregir filtraciones, reducir temperatura o extender la vida útil de la cubierta.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    <article
                        className="lift group flex min-h-[560px] flex-col overflow-hidden rounded-[28px] bg-navy text-white md:row-span-2"
                        data-aos="fade-up"
                    >
                        <div className="relative h-[260px] overflow-hidden">
                            <Image
                                src="/brand/pinturaPoli.png"
                                alt="Poliuretano"
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition duration-700 group-hover:scale-105"
                            />
                        </div>
                        <div className="flex flex-1 flex-col gap-3.5 p-8">
                            <span className="font-display text-sm text-mist">01</span>
                            <h3 className="font-display text-3xl font-bold">{featuredService.title}</h3>
                            <p className="text-[15px] leading-relaxed text-fog">{featuredService.detail}</p>
                        </div>
                    </article>

                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <article
                                key={service.title}
                                className="lift flex flex-col gap-3.5 rounded-[28px] border border-sand bg-white p-8"
                                data-aos="fade-up"
                                data-aos-delay={(index + 1) * 80}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-sky text-brand-blue">
                                        <Icon className="text-2xl" aria-hidden="true" />
                                    </span>
                                    <span className="font-display text-sm text-[#6B7590]">
                                        {String(index + 2).padStart(2, "0")}
                                    </span>
                                </div>
                                <h3 className="font-display text-2xl font-bold">{service.title}</h3>
                                <p className="text-[15px] leading-relaxed text-muted">{service.detail}</p>
                            </article>
                        );
                    })}

                    <article
                        className="lift flex flex-col gap-3.5 rounded-[28px] bg-sky p-8 md:col-span-2 lg:col-span-3"
                        data-aos="fade-up"
                    >
                        <div className="flex items-center gap-3">
                            <span className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-brand-blue text-white">
                                <FaRulerCombined className="text-2xl" aria-hidden="true" />
                            </span>
                            <span className="font-display text-sm text-[#3D4C70]">06</span>
                        </div>
                        <h3 className="font-display text-2xl font-bold">{lastService.title}</h3>
                        <p className="max-w-3xl text-[15px] leading-relaxed text-[#3D4C70]">{lastService.detail}</p>
                    </article>
                </div>
            </section>

            {/* VALOR */}
            <section id="impacto" className="bg-navy text-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 py-24 md:px-10 md:py-28 lg:flex-row">
                    <div className="flex flex-col gap-5 lg:w-[42%]" data-aos="fade-up">
                        <h2 className="display-heading text-4xl md:text-[48px]">Información que genera valor para tu decisión</h2>
                        <p className="max-w-md text-[17px] leading-relaxed text-fog">
                            Una solución diseñada que reduce los costos causados por la humedad, mejora el aislamiento térmico y asegura que tus operaciones no se detengan.
                        </p>
                        <div className="relative mt-3 h-56 overflow-hidden rounded-3xl">
                            <Image
                                src="/trabajos/12mayopoluretano.jpeg"
                                alt="Impermeabilización y pintura en bodega"
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover"
                            />
                        </div>
                    </div>

                    <div className="grid flex-1 content-start gap-4 sm:grid-cols-2">
                        {valuePoints.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="flex flex-col gap-3 rounded-3xl bg-navy-card p-7"
                                    data-aos="fade-up"
                                    data-aos-delay={i * 90}
                                >
                                    <Icon className="text-[26px] text-[#7FB0FF]" aria-hidden="true" />
                                    <h3 className="font-display text-[21px] font-bold">{item.title}</h3>
                                    <p className="text-[15px] leading-relaxed text-fog">{item.detail}</p>
                                </div>
                            );
                        })}

                        <ul
                            className="grid gap-x-7 gap-y-4 rounded-3xl bg-navy-card p-7 sm:col-span-2 md:grid-cols-2"
                            data-aos="fade-up"
                        >
                            {benefits.map((benefit) => (
                                <li key={benefit} className="flex items-start gap-3">
                                    <FaCheck className="mt-1 shrink-0 text-brand-orange" aria-hidden="true" />
                                    <span className="text-[15px] leading-normal text-[#E3EAF7]">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* PROCESO */}
            <section id="proceso" className="mx-auto max-w-7xl px-5 pb-24 pt-24 md:px-10 md:pt-28">
                <div className="mb-14 flex max-w-2xl flex-col gap-4" data-aos="fade-up">
                    <h2 className="display-heading text-4xl md:text-[52px]">Nuestro proceso</h2>
                    <p className="text-[17px] leading-relaxed text-muted">
                        Seguimos un proceso claro para que tengas visibilidad del trabajo, los tiempos y los resultados.
                    </p>
                </div>
                <ol className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {steps.map((step, i) => {
                        const isLast = i === steps.length - 1;
                        return (
                            <li
                                key={step}
                                className={`flex flex-col gap-4 border-t-[3px] pr-8 pt-6 ${isLast ? "border-brand-orange" : "border-navy"}`}
                                data-aos="fade-up"
                                data-aos-delay={i * 90}
                            >
                                <span
                                    className={`font-display text-[44px] font-bold leading-none ${isLast ? "text-navy" : "text-brand-blue"}`}
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <span className="text-[15px] leading-relaxed text-muted">{step}</span>
                            </li>
                        );
                    })}
                </ol>
            </section>

            {/* GALERÍA */}
            <section id="galeria" className="mx-auto max-w-7xl px-5 pb-24 pt-8 md:px-10 md:pb-28">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-6" data-aos="fade-up">
                    <h2 className="display-heading max-w-xl text-4xl md:text-[52px]">Galería de proyectos realizados</h2>
                    <p className="max-w-xl text-[17px] leading-relaxed text-muted">
                        Conoce resultados reales de aplicación en campo. Cada imagen refleja acabados, protección y calidad
                        de ejecución en diferentes tipos de superficies.
                    </p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {projectGallery.map((photo, index) => (
                        <button
                            type="button"
                            key={photo.src}
                            onClick={() => setLightboxIndex(index)}
                            aria-label={`Ampliar foto: ${photo.label}`}
                            className={`group relative block overflow-hidden rounded-3xl bg-[#1B2A4A] text-left ${photo.className}`}
                            data-aos="zoom-in"
                            data-aos-delay={index * 70}
                        >
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition duration-700 group-hover:scale-105"
                            />
                            <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-navy">
                                {photo.label}
                            </span>
                            <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy/70 text-white opacity-0 transition group-hover:opacity-100">
                                <FaExpand className="text-sm" aria-hidden="true" />
                            </span>
                        </button>
                    ))}
                </div>
            </section>

            {/* CONTACTO */}
            <section id="contacto" className="mx-auto max-w-7xl px-5 pb-24 md:px-10 md:pb-28">
                <div
                    className="flex flex-col gap-12 rounded-[32px] bg-brand-blue p-8 text-white md:rounded-[40px] md:p-16 lg:flex-row"
                    data-aos="fade-up"
                >
                    <div className="flex flex-1 flex-col gap-5">
                        <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-[56px]">
                            Contacto
                        </h2>
                        <p className="max-w-md text-[17px] leading-relaxed text-[#E3ECFF]">
                            Convierte tu problema en una solución duradera.
                            Te asesoramos sin compromiso y te damos una propuesta clara desde el primer contacto.
                        </p>
                        <a
                            href="mailto:impermeabilizaciones29@gmail.com"
                            className="self-start break-all rounded-full bg-white px-6 py-3.5 text-[15px] font-bold text-navy transition hover:-translate-y-0.5"
                        >
                            impermeabilizaciones29@gmail.com
                        </a>
                    </div>

                    <div className="flex flex-1 flex-col gap-3">
                        <a
                            href={WHATSAPP_OPTION.href}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="lift flex items-center gap-4 rounded-[20px] bg-white px-6 py-5 text-navy"
                        >
                            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#DFF6E7] text-[#0E7A3A]">
                                <AiOutlineWhatsApp className="text-[26px]" aria-hidden="true" />
                            </span>
                            <span className="flex flex-1 flex-col gap-0.5">
                                <span className="text-[13px] text-muted">WhatsApp</span>
                                <span className="text-lg font-bold">Solicita presupuesto</span>
                                <span className="text-xs text-muted">{WHATSAPP_OPTION.label}</span>
                            </span>
                        </a>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <a
                                href="https://share.google/Wz59zQhGrAETbPFYA"
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="lift flex items-start gap-3 rounded-[20px] border border-[#4F86F0] bg-[#0A4FC6] px-5 py-4"
                            >
                                <AiFillGoogleSquare className="mt-0.5 shrink-0 text-2xl text-amber-300" aria-hidden="true" />
                                <span className="flex flex-col gap-1">
                                    <span className="text-[13px] text-[#DCE8FF]">Google</span>
                                    <span className="font-bold">Encuéntranos en Maps</span>
                                    <span className="text-xs text-[#DCE8FF]">Ubicación y reseñas</span>
                                </span>
                            </a>
                            <a
                                href="https://www.facebook.com/profile.php?id=100064214340903&locale=af_ZA#"
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="lift flex items-start gap-3 rounded-[20px] border border-[#4F86F0] bg-[#0A4FC6] px-5 py-4"
                            >
                                <AiOutlineFacebook className="mt-0.5 shrink-0 text-2xl text-white" aria-hidden="true" />
                                <span className="flex flex-col gap-1">
                                    <span className="text-[13px] text-[#DCE8FF]">Facebook</span>
                                    <span className="font-bold">Ver trabajos y reseñas</span>
                                    <span className="text-xs text-[#DCE8FF]">Fotos de proyectos</span>
                                </span>
                            </a>
                        </div>
                        <p className="mt-2 flex items-start gap-2.5 rounded-2xl bg-[#0A4FC6] px-4 py-3.5 text-[13px] leading-relaxed text-[#E3ECFF]">
                            <FaShieldAlt className="mt-0.5 shrink-0" aria-hidden="true" />
                            <span>
                                Aviso de prevención: nunca solicitamos NIP, contraseñas, códigos OTP ni pagos a cuentas no verificadas.
                                Antes de transferir, valida datos desde la sección de{" "}
                                <Link href="/seguridad" className="text-white underline underline-offset-2">
                                    seguridad
                                </Link>
                                .
                            </span>
                        </p>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-navy text-mist">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-12 text-sm md:px-10">
                    <div className="flex items-center gap-3">
                        <Image
                            src="/brand/techo2.png"
                            alt=""
                            width={48}
                            height={32}
                            className="h-8 w-12 rounded-lg bg-white object-contain p-[3px]"
                        />
                        <span>
                            © {currentYear} Hernández Impermeabilizaciones &amp; Poliuretano. Todos los derechos reservados.
                        </span>
                    </div>
                    <div className="flex gap-6">
                        <Link href="/aviso-privacidad" className="text-[#DCE4F3] transition hover:text-white">
                            Aviso de privacidad
                        </Link>
                        <Link href="/seguridad" className="text-[#DCE4F3] transition hover:text-white">
                            Seguridad
                        </Link>
                    </div>
                </div>
            </footer>

            {lightboxIndex !== null && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 p-4 backdrop-blur-sm"
                    onClick={() => setLightboxIndex(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={projectGallery[lightboxIndex].label}
                >
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightboxIndex(null);
                        }}
                        aria-label="Cerrar"
                        className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                    >
                        <FaTimes />
                    </button>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightboxIndex((i) => (i === null ? null : (i - 1 + projectGallery.length) % projectGallery.length));
                        }}
                        aria-label="Anterior"
                        className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white transition hover:bg-white/20"
                    >
                        ‹
                    </button>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightboxIndex((i) => (i === null ? null : (i + 1) % projectGallery.length));
                        }}
                        aria-label="Siguiente"
                        className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white transition hover:bg-white/20"
                    >
                        ›
                    </button>
                    <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
                        <div className="relative aspect-[4/3] w-full">
                            <Image
                                src={projectGallery[lightboxIndex].src}
                                alt={projectGallery[lightboxIndex].alt}
                                fill
                                sizes="100vw"
                                className="rounded-xl object-contain"
                            />
                        </div>
                        <p className="mt-3 text-center text-sm text-fog">{projectGallery[lightboxIndex].label}</p>
                    </div>
                </div>
            )}
        </main>
    );
}
