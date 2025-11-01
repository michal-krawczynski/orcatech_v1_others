import Keycloak from "keycloak-js"

const keycloak = new Keycloak({
    url: "http://localhost:8081/auth",   // URL Twojego Keycloaka
    realm: "orcatech",               // nazwa realm
    clientId: "frontend-shop",       // client zdefiniowany w Keycloak
})

export default keycloak