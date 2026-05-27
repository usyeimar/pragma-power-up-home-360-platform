# 🔑 Flujo de autenticación (JWT)

[← Volver al README](../README.md)

La autenticación en Home360 sigue el patrón **OAuth2 Resource Server con JWT**, con `service-user` como emisor y `service-gateway` como validador centralizado.

## 🚶 Pasos del flujo

1. **Login**: Cliente envía credenciales a `POST /api/v1/auth/sign-in` (service-user vía Gateway).
2. **Emisión de Token**: service-user valida y genera un JWT firmado (incluye `userId`, `email`, `role`, `exp`).
3. **Uso del Token**: Cliente incluye `Authorization: Bearer <token>` en cabeceras para rutas protegidas.
4. **Validación en Gateway**: service-gateway valida firma y expiración del JWT.
5. **Propagación de Identidad**: `ClaimsToHeadersFilter` añade `X-User-Id` y `X-User-Roles` a la petición antes de reenviar al microservicio interno.
6. **Autorización en Microservicios**: Servicios internos pueden usar estas cabeceras para lógica de negocio o autorización granular.

## 📊 Diagrama del flujo

```
┌─────────┐    1. POST /auth/sign-in    ┌──────────────┐    2. validate creds    ┌──────────────┐
│ Cliente │ ───────────────────────────▶│   Gateway    │ ──────────────────────▶│ service-user │
└─────────┘                              └──────────────┘                         └──────┬───────┘
                                                                                         │
                                                                                3. firma JWT
                                                                                         │
┌─────────┐    4. JWT firmado             ┌──────────────┐                                ▼
│ Cliente │ ◀────────────────────────────│   Gateway    │ ◀───────────────────────────────┘
└────┬────┘                              └──────────────┘
     │
     │  5. GET /api/v1/properties
     │     Authorization: Bearer <JWT>
     ▼
┌──────────────┐  6. valida firma+exp     ┌─────────────────────────┐  7. añade X-User-Id    ┌──────────────┐
│   Gateway    │ ───────────────────────▶│ ClaimsToHeadersFilter   │ ─────────────────────▶│ service-home │
└──────────────┘                          └─────────────────────────┘  + X-User-Roles        └──────────────┘
```

## 🧩 Componentes técnicos

| Componente | Tecnología | Rol |
| --- | --- | --- |
| Emisor del JWT | `nimbus-jose-jwt` en service-user | Firma el token con la clave privada/secreta |
| Validador del JWT | OAuth2 Resource Server (Spring Security) en service-gateway | Verifica firma y expiración |
| Filtro de propagación | `ClaimsToHeadersFilter` en service-gateway | Convierte claims del JWT en cabeceras HTTP downstream |

## 🛡️ Cabeceras propagadas

Tras validar el JWT, el Gateway añade:

- `X-User-Id` — identificador del usuario autenticado
- `X-User-Roles` — roles del usuario (separados por coma)

Cualquier microservicio puede leer estas cabeceras para reglas de autorización granular sin re-validar el JWT.

## ➡️ Siguiente

- [🌊 Flujo completo de una solicitud →](04-request-flow.md)
