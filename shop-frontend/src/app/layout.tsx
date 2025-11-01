"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { AuthProvider } from "@/lib/auth-context"
import Navbar from "@/components/Navbar"
import { ReactNode, useState } from "react"

export default function RootLayout({ children }: { children: ReactNode }) {
    // robimy QueryClient tylko raz (nie przy każdym rerenderze)
    const [queryClient] = useState(() => new QueryClient())

    return (
        <html lang="pl">
        <body>
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <Navbar />
                {children}
            </AuthProvider>
        </QueryClientProvider>
        </body>
        </html>
    )
}
