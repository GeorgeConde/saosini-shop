"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, Settings, UserRound, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { waLink } from "@/lib/site";

const LINKS = [
    { href: "/", label: "Inicio" },
    { href: "/catalogo", label: "Reproductores" },
    { href: "/nosotros", label: "La granja" },
    { href: "/cursos", label: "Cursos" },
    { href: "/herramientas", label: "Herramientas" },
    { href: "/blog", label: "Guía" },
    { href: "/contacto", label: "Contacto" },
];

const WA_TEXT = "Hola Granja Saosini, quisiera información sobre sus reproductores.";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { data: session } = useSession();
    const isAdmin = (session?.user as { role?: string } | undefined)?.role === "ADMIN";
    const accountHref = session ? (isAdmin ? "/admin" : "/cuenta") : "/login";

    // Close the mobile menu after navigating (state adjusted during render,
    // as React recommends instead of an effect).
    const [menuPath, setMenuPath] = useState(pathname);
    if (menuPath !== pathname) {
        setMenuPath(pathname);
        setIsOpen(false);
    }

    const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
    const iconBtn = "w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 hover:text-primary hover:border-primary/40 transition-colors";

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200/70">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Principal">
                <div className="flex items-center justify-between h-18 gap-6">
                    <Link href="/" className="shrink-0" aria-label="Granja Saosini, inicio">
                        <Image src="/images/logo-saosini-dark.svg" alt="Granja Saosini" width={140} height={40} priority />
                    </Link>

                    <ul className="hidden xl:flex items-center gap-1">
                        {LINKS.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`relative block whitespace-nowrap px-3.5 py-2 text-[13px] font-semibold uppercase tracking-wider transition-colors ${isActive(link.href) ? "text-primary" : "text-neutral-600 hover:text-primary"}`}
                                >
                                    {link.label}
                                    {isActive(link.href) && <span className="absolute left-3.5 right-3.5 -bottom-1 h-0.5 rounded-full bg-secondary" />}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-2">
                        <a href={waLink(WA_TEXT)} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" title="WhatsApp" className={`${iconBtn} hidden sm:flex`}>
                            <MessageCircle className="w-[18px] h-[18px]" />
                        </a>
                        <Link href={accountHref} aria-label={session ? (isAdmin ? "Panel de administración" : "Mi cuenta") : "Ingresar"} title={session ? "Mi cuenta" : "Ingresar"} className={iconBtn}>
                            {isAdmin ? <Settings className="w-[18px] h-[18px]" /> : <UserRound className="w-[18px] h-[18px]" />}
                        </Link>
                        {session && (
                            <button onClick={() => signOut({ callbackUrl: "/" })} aria-label="Cerrar sesión" title="Cerrar sesión" className={`${iconBtn} hidden xl:flex`}>
                                <LogOut className="w-[18px] h-[18px]" />
                            </button>
                        )}
                        <Link href="/catalogo" className="hidden xl:inline-flex btn-primary py-2.5 px-5 text-sm ml-1">
                            Ver reproductores
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isOpen}
                            className={`${iconBtn} xl:hidden`}
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {isOpen && (
                <div className="xl:hidden bg-white border-t border-neutral-200 h-[calc(100dvh-4.5rem)] overflow-y-auto">
                    <ul className="px-6 py-4">
                        {LINKS.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`flex items-center justify-between py-4 border-b border-neutral-200 font-display text-xl font-semibold uppercase ${isActive(link.href) ? "text-secondary-dark" : "text-primary-dark"}`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="px-6 pb-10 pt-2 space-y-3">
                        <a href={waLink(WA_TEXT)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full py-3.5">
                            <MessageCircle className="w-5 h-5" /> Escríbenos por WhatsApp
                        </a>
                        {session && (
                            <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full flex items-center justify-center gap-2 py-3 text-neutral-500 text-sm">
                                <LogOut className="w-4 h-4" /> Cerrar sesión
                            </button>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
