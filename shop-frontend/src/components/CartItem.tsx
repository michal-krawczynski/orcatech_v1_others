"use client"

export default function CartItem({ item }: { item: any }) {
    return (
        <li className="border p-2 rounded flex justify-between items-center">
            <div>
                {item.product?.name || `Konfigurator #${item.configurator_order?.id}`} x{item.quantity}
            </div>
            <div className="font-semibold">{item.total_gross} zł</div>
        </li>
    )
}
