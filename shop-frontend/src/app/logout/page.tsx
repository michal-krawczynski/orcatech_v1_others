"use client"
import { useAuth } from "@/lib/auth-context"
import { useEffect } from "react"

export default function LogoutPage() {
    const { logout } = useAuth()

    useEffect(() => {
        logout()
    }, [])

    return <p>Wylogowywanie...</p>
}
