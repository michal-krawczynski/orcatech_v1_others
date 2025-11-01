"use client"

import { createContext, useContext, useEffect, useState } from "react"
import keycloak from "./keycloak"

interface AuthContextType {
    isAuthenticated: boolean
    token: string | null
    login: () => void
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [token, setToken] = useState<string | null>(null)

    useEffect(() => {
        keycloak
            .init({
                onLoad: "check-sso",   // albo "login-required", jeśli chcesz wymuszać logowanie od razu
                checkLoginIframe: false,
                pkceMethod: "S256",    // najlepsza metoda PKCE
            })
            .then((auth) => {
                setIsAuthenticated(auth)
                setToken(keycloak.token || null)

                // automatyczne odświeżanie tokena
                setInterval(() => {
                    keycloak.updateToken(60).then((refreshed) => {
                        if (refreshed) {
                            setToken(keycloak.token || null)
                        }
                    })
                }, 60000)
            })
    }, [])

    const login = () => keycloak.login()
    const logout = () => keycloak.logout()

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
    return ctx
}
