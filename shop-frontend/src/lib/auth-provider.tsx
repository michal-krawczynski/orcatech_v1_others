"use client"

import { ReactNode, useEffect, useState } from "react"
import keycloak from "./keycloak"

export default function AuthProvider({ children }: { children: ReactNode }) {
    const [authenticated, setAuthenticated] = useState(false)

    useEffect(() => {
        keycloak.init({
            onLoad: "login-required", // automatyczne logowanie
            checkLoginIframe: false,
        }).then(auth => {
            setAuthenticated(auth)
        })
    }, [])

    if (!authenticated) return <p>Ładowanie logowania...</p>

    return <>{children}</>
}
