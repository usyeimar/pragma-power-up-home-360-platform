# ⚙️ Microservicios

[← Volver al README](../README.md)

Home360 está compuesto por 7 microservicios + herramientas auxiliares, cada uno con una responsabilidad clara y su propio esquema de base de datos.

## 🚪 API Gateway (service-gateway)

- **Tecnología**: Spring Cloud Gateway MVC
- **Responsabilidad**: Punto único de entrada (SPE). Enrutamiento, validación de JWT (OAuth2 Resource Server), agregación de Swagger UI.
- **Puerto**: 8080

## 🧭 Service Discovery (service-discovery)

- **Tecnología**: Netflix Eureka Server
- **Responsabilidad**: Registro y descubrimiento dinámico de instancias de microservicios.
- **Puerto**: 8761

## 👤 Usuarios (service-user)

- **Gestión**: Usuarios, autenticación (emisión de JWT), roles.
- **Base de Datos**: `services_user`
- **Puerto**: 8081

## 🏠 Propiedades (service-home)

- **Gestión**: CRUD de propiedades, categorías, ubicaciones (departamentos, ciudades, barrios), gestión de imágenes (almacenamiento local), tareas programadas para actualización de estado de propiedades.
- **Base de Datos**: `services_home`
- **Puerto**: 8082

## 🚶 Visitas (service-visits)

- **Gestión**: Visitas a propiedades (en desarrollo inicial).
- **Base de Datos**: `services_visits`
- **Puerto (predeterminado)**: `${SERVER_PORT_SERVICE_VISITS}` (ej: 8083)

## 💸 Pagos & Transacciones (service-transactions)

- **Gestión**: Transacciones inmobiliarias (en desarrollo inicial).
- **Base de Datos**: `services_transactions`
- **Puerto (predeterminado)**: `${SERVER_PORT_SERVICE_TRANSACTIONS}` (ej: 8084)

## 🗃️ Persistencia (mysql-db)

- **Tecnología**: MySQL 8.0
- **Configuración**: Esquemas dedicados por servicio, inicializados por `init-db.sql`. Datos persistidos en volumen Docker.
- **Puerto (host predeterminado)**: 3306

## 🛠️ Herramientas adicionales

- **📊 phpmyadmin**: Administración web para MySQL. Puerto: **8088**
- **⚙️ service-config**: Spring Cloud Config Server (uso limitado actualmente). Puerto: **8085**

## 📋 Tabla resumen

| Servicio | Puerto | Esquema BD | Estado |
| --- | --- | --- | --- |
| service-gateway | 8080 | — | ✅ Activo |
| service-discovery | 8761 | — | ✅ Activo |
| service-user | 8081 | services_user | ✅ Activo |
| service-home | 8082 | services_home | ✅ Activo |
| service-visits | 8083 | services_visits | 🚧 En desarrollo |
| service-transactions | 8084 | services_transactions | 🚧 En desarrollo |
| service-config | 8085 | — | 🟡 Uso limitado |
| mysql-db | 3306 | (todos) | ✅ Activo |
| phpmyadmin | 8088 | — | ✅ Activo |

## ➡️ Siguiente

- [🔑 Flujo de autenticación con JWT →](03-authentication.md)
