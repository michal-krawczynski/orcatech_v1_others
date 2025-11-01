"use client"
import { useAuth } from "@/lib/auth-context"

export default function LoginPage() {
    const { login, isAuthenticated } = useAuth()

    if (isAuthenticated) {
        return <p>✅ Jesteś zalogowany! Możesz wrócić do <a href="/">strony głównej</a>.</p>
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold mb-4">Logowanie</h1>
            <button
                onClick={login}
                className="bg-indigo-600 text-white px-4 py-2 rounded"
            >
                🔐 Zaloguj się przez Keycloak
            </button>
        </div>
    )
}
