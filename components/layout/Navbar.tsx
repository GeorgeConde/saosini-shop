"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, Settings, UserRound, MessageCircle, Truck } from "lucide-react";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { CONTACT, waLink } from "@/lib/site";

const LINKS = [
    { href: "/catalogo", label: "Reproductores" },
    { href: "/nosotros", label: "La granja" },
    { href: "/cursos", label: "Cursos" },
    { href: "/herramientas", label: "Herramientas" },
    { href: "/blog", label: "Guía" },
    { href: "/videos", label: "Videos" },
    { href: "/contacto", label: "Contacto" },
];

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

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header className="sticky top-0 z-50">
            {/* Utility bar */}
            <div className="hidden md:block bg-neutral-950 text-white/70 text-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                        <Truck className="w-3.5 h-3.5 text-secondary" />
                        {CONTACT.shipping}
                    </span>
                    <a
                        href={waLink("Hola Granja Saosini, quisiera información sobre sus reproductores.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 hover:text-secondary transition-colors"
                    >
                        <MessageCircle className="w-3.5 h-3.5 text-secondary" />
                        WhatsApp {CONTACT.whatsappDisplay}
                    </a>
                </div>
            </div>

            <nav className="bg-primary-dark/97 backdrop-blur-md border-b border-white/10" aria-label="Principal">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-18 xl:h-20 gap-6">
                        <Link href="/" className="shrink-0" aria-label="Granja Saosini, inicio">
                            <Image src="/images/logo-saosini.svg" alt="Granja Saosini" width={148} height={42} priority />
                        </Link>

                        <ul className="hidden xl:flex items-center gap-1">
                            {LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`relative whitespace-nowrap px-3 py-2 text-[0.9rem] font-medium tracking-wide transition-colors ${isActive(link.href) ? "text-white" : "text-white/70 hover:text-white"}`}
                                    >
                                        {link.label}
                                        <span
                                            className={`absolute left-3 right-3 -bottom-0.5 h-px bg-secondary transition-transform origin-left ${isActive(link.href) ? "scale-x-100" : "scale-x-0"}`}
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="hidden xl:flex items-center gap-2">
                            {session ? (
                                <>
                                    <Link href={accountHref} aria-label={isAdmin ? "Panel de administración" : "Mi cuenta"} title={isAdmin ? "Panel de administración" : "Mi cuenta"} className="p-2 text-white/70 hover:text-secondary transition-colors">
                                        {isAdmin ? <Settings className="w-5 h-5" /> : <UserRound className="w-5 h-5" />}
                                    </Link>
                                    <button onClick={() => signOut({ callbackUrl: "/" })} aria-label="Cerrar sesión" title="Cerrar sesión" className="p-2 text-white/70 hover:text-secondary transition-colors">
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </>
                            ) : (
                                <Link href="/login" className="px-3 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                                    Ingresar
                                </Link>
                            )}
                            <Link
                                href="/catalogo"
                                className="ml-1 inline-flex items-center rounded-md border border-secondary/70 px-4 py-2 text-sm font-semibold text-secondary-light hover:bg-secondary hover:border-secondary hover:text-primary-dark transition-colors"
                            >
                                Ver reproductores
                            </Link>
                        </div>

                        <div className="flex items-center gap-1 xl:hidden">
                            <Link href={accountHref} aria-label={session ? "Mi cuenta" : "Ingresar"} className="p-2 text-white/70 hover:text-secondary transition-colors">
                                {isAdmin ? <Settings className="w-5 h-5" /> : <UserRound className="w-5 h-5" />}
                            </Link>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                                aria-expanded={isOpen}
                                className="p-2 text-white hover:text-secondary transition-colors"
                            >
                                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {isOpen && (
                    <div className="xl:hidden bg-primary-dark border-t border-white/10 h-[calc(100dvh-4.5rem)] overflow-y-auto">
                        <ul className="px-6 py-6 divide-y divide-white/10">
                            <li>
                                <Link href="/" className="block py-4 font-display text-2xl text-white">
                                    Inicio
                                </Link>
                            </li>
                            {LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={`block py-4 font-display text-2xl ${isActive(link.href) ? "text-secondary" : "text-white"}`}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="px-6 pb-10 space-y-3">
                            <a
                                href={waLink("Hola Granja Saosini, quisiera información sobre sus reproductores.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 rounded-md bg-secondary py-3.5 font-semibold text-primary-dark"
                            >
                                <MessageCircle className="w-5 h-5" />
                                Escríbenos por WhatsApp
                            </a>
                            {session && (
                                <button
                                    onClick={() => signOut({ callbackUrl: "/" })}
                                    className="w-full flex items-center justify-center gap-2 py-3 text-white/60 text-sm"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Cerrar sesión
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
