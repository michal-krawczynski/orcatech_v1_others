"use client"
import { useCart } from "@/hooks/useCart"
import CartItem from "@/components/CartItem"

export default function CartPage() {
    const { cart, clearCart } = useCart()

    if (cart.isLoading) return <p>Ładowanie koszyka…</p>
    if (!cart.data || cart.data.items.length === 0) return <p>Koszyk pusty</p>

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Twój koszyk</h1>

            <ul className="space-y-2">
                {cart.data.items.map((item: any) => (
                    <CartItem key={item.id} item={item} />
                ))}
            </ul>

            <div className="mt-6 border-t pt-4">
                <p>Suma netto: {cart.data.total_net} zł</p>
                <p>Suma brutto: {cart.data.total_gross} zł</p>
            </div>

            <div className="mt-6 flex gap-4">
                <button
                    onClick={() => clearCart.mutate()}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >
                    Wyczyść koszyk
                </button>
                <a
                    href="/checkout"
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Przejdź do kasy →
                </a>
            </div>
        </div>
    )
}
