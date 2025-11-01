"use client"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/api"

export function useCart() {
    const queryClient = useQueryClient()

    // pobranie koszyka
    const cart = useQuery({
        queryKey: ["cart"],
        queryFn: async () => {
            const res = await api.get("/cart/")
            return res.data
        },
    })

    // dodanie produktu
    const addItem = useMutation({
        mutationFn: async (productId: number) => {
            const res = await api.post("/cart-items/", { product_id: productId, quantity: 1 })
            return res.data
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    })

    // wyczyszczenie koszyka
    const clearCart = useMutation({
        mutationFn: async () => {
            await api.delete("/cart/clear/")
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    })

    return { cart, addItem, clearCart }
}
