"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, LogOut, Settings, UserRound } from "lucide-react";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { data: session } = useSession();
    const isAdmin = (session?.user as { role?: string } | undefined)?.role === "ADMIN";

    // Navigation links — split for left/right of logo
    const leftLinks = [
        { href: "/", label: "Inicio" },
        { href: "/catalogo", label: "Reproductores" },
        { href: "/herramientas", label: "Herramientas" },
    ];

    const rightLinks = [
        { href: "/blog", label: "Guía" },
        { href: "/videos", label: "Videos" },
        { href: "/contacto", label: "Contacto" },
    ];

    return (
        <>
            <nav className="sticky top-0 z-50 bg-primary-dark/95 backdrop-blur-lg shadow-lg border-b border-primary/30">
                {/* Subtle gold accent line at top */}
                <div className="h-1 bg-gradient-to-r from-secondary-dark via-secondary to-secondary-dark" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">

                        {/* Left Navigation Links — Desktop */}
                        <div className="hidden lg:flex items-center space-x-6 flex-1 justify-end pr-8 h-full">
                            {leftLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-white/90 hover:text-secondary font-semibold text-base tracking-wide transition-colors h-full flex items-center px-2 uppercase"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Center Logo */}
                        <Link href="/" className="flex items-center group shrink-0 relative z-10">
                            <Image
                                src="/images/logo-saosini.svg"
                                alt="SAOSINI"
                                width={160}
                                height={45}
                                className="group-hover:opacity-80 transition-opacity duration-300"
                                priority
                            />
                        </Link>

                        {/* Right Navigation Links — Desktop */}
                        <div className="hidden lg:flex items-center space-x-6 flex-1 pl-8 h-full">
                            {rightLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-white/90 hover:text-secondary font-semibold text-base tracking-wide transition-colors h-full flex items-center px-2 uppercase"
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {/* Spacer pushes actions to far right */}
                            <div className="flex-1" />

                            {/* Desktop Actions */}
                            <div className="flex items-center space-x-3">
                                {session ? (
                                    <div className="flex items-center space-x-1">
                                        <Link href={isAdmin ? "/admin" : "/cuenta"} aria-label={isAdmin ? "Panel de administración" : "Mi cuenta"} title={isAdmin ? "Panel de administración" : "Mi cuenta"} className="p-2 text-white/70 hover:text-secondary transition-colors">
                                            {isAdmin ? <Settings className="w-5 h-5" /> : <UserRound className="w-5 h-5" />}
                                        </Link>
                                        <button onClick={() => signOut({ callbackUrl: '/' })} aria-label="Cerrar sesión" title="Cerrar sesión" className="p-2 text-white/70 hover:text-red-400 transition-colors">
                                            <LogOut className="w-5 h-5" />
                                        </button>
                                    </div>
                                ) : (
                                    <Link href="/login" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-secondary transition-colors">
                                        <UserRound className="w-5 h-5" /> Ingresar
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Mobile Actions */}
                        <div className="flex items-center space-x-3 lg:hidden">
                            <Link href={session ? (isAdmin ? "/admin" : "/cuenta") : "/login"} aria-label={session ? "Mi cuenta" : "Ingresar"} className="p-2 text-white/70 hover:text-secondary transition-colors">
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

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="lg:hidden bg-primary-dark/98 backdrop-blur-lg border-t border-primary/20 h-screen overflow-y-auto pb-32">
                        <div className="px-5 pt-6 space-y-5">
                            <Link href="/" className="block text-lg font-bold text-white uppercase tracking-wide" onClick={() => setIsOpen(false)}>
                                Inicio
                            </Link>

                            <Link href="/catalogo" className="block text-lg font-bold text-white uppercase tracking-wide" onClick={() => setIsOpen(false)}>
                                Reproductores
                            </Link>

                            <Link href="/blog" className="block text-lg font-bold text-white uppercase tracking-wide" onClick={() => setIsOpen(false)}>
                                Guía del Productor
                            </Link>

                            <Link href="/herramientas" className="block text-lg font-bold text-white uppercase tracking-wide" onClick={() => setIsOpen(false)}>
                                Herramientas
                            </Link>

                            <Link href="/videos" className="block text-lg font-bold text-white uppercase tracking-wide" onClick={() => setIsOpen(false)}>
                                Videos
                            </Link>

                            <Link href="/contacto" className="block text-lg font-bold text-white uppercase tracking-wide" onClick={() => setIsOpen(false)}>
                                Contacto
                            </Link>

                            {session && (
                                <button
                                    onClick={() => { signOut({ callbackUrl: '/' }); setIsOpen(false); }}
                                    className="flex items-center space-x-2 text-red-400 font-semibold pt-4 border-t border-white/10"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Cerrar sesión</span>
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}
