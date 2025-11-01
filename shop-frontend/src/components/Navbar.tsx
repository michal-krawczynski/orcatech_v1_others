"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/hooks/useCart"

export default function Navbar() {
    const { cart } = useCart()
    const cartCount = cart.data?.items?.length ?? 0

    return (
        <nav className="bg-white border-b shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-800">
                            OrcaTech Shop
                        </Link>
                    </div>

                    {/* Linki */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/products" className="text-gray-700 hover:text-indigo-600 transition">
                            Produkty
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-indigo-600 transition">
                            O nas
                        </Link>
                        <Link href="/contact" className="text-gray-700 hover:text-indigo-600 transition">
                            Kontakt
                        </Link>
                    </div>

                    {/* Prawa strona: login + koszyk */}
                    <div className="flex items-center gap-4">
                        <button className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 transition">
                            Zaloguj
                        </button>

                        <Link href="/cart" className="relative flex items-center">
                            <ShoppingCart className="h-6 w-6 text-gray-700" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}
