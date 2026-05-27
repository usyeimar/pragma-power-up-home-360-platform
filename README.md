# 🏡 Home360 — Tu casa a un click

> Plataforma inmobiliaria digital construida con una arquitectura de microservicios moderna, aplicando **Diseño Orientado al Dominio (DDD)** y **arquitectura Hexagonal (Puertos y Adaptadores)**.

<p>
  <img src="https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring%20Boot-3.x-6DB33F?logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring%20Cloud-Gateway-6DB33F?logo=spring&logoColor=white" />
  <img src="https://img.shields.io/badge/Netflix-Eureka-E50914?logo=netflix&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-OAuth2-000000?logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/Gradle-02303A?logo=gradle&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Swagger-OpenAPI%203-85EA2D?logo=swagger&logoColor=black" />
</p>

---

## 🧭 ¿De qué se trata?

**Home360** es una solución integral para la gestión de propiedades inmobiliarias, descompuesta en microservicios especializados:

- 👤 **Gestión de usuarios y autenticación** (emisión de JWT, roles)
- 🏠 **Administración de propiedades e imágenes** (CRUD, categorías, ubicaciones, almacenamiento local)
- 🚶 **Gestión de visitas** (en desarrollo)
- 💸 **Procesamiento de transacciones** (en desarrollo)

La comunicación cliente↔servicios se centraliza en un **API Gateway**; los servicios se registran y descubren con **Netflix Eureka**; la persistencia es **MySQL** con un esquema dedicado por servicio.

## 🏗️ Vista de arquitectura

```
+-----------+      +---------------------+      +-------------------------+      +---------------------+      +-----------------+
|  Usuario  |----->|     API Gateway     |----->|   Service Discovery     |<---->|    Microservicio    |----->| Base de Datos   |
| (Cliente) |      | (service-gateway)   |      |   (service-discovery)   |      | (ej: service-home)  |      | (mysql-db)      |
+-----------+      +---------------------+      +-------------------------+      +---------------------+      +-----------------+
      ^                        |                                                            |                        |
      |                        |                                                            |                        |
      +------------------------+----------------------Respuesta-----------------------------+------------------------+
```

📖 Detalles en [`docs/01-architecture.md`](docs/01-architecture.md).

## 🧩 Microservicios

| Servicio | Puerto | Responsabilidad |
| --- | --- | --- |
| 🚪 **service-gateway** | 8080 | API Gateway — enrutamiento, validación JWT, Swagger consolidado |
| 🧭 **service-discovery** | 8761 | Eureka Server — registro y descubrimiento |
| 👤 **service-user** | 8081 | Usuarios, autenticación, emisión de JWT, roles |
| 🏠 **service-home** | 8082 | Propiedades, categorías, ubicaciones, imágenes, tareas programadas |
| 🚶 **service-visits** | 8083 | Visitas a propiedades (🚧 en desarrollo) |
| 💸 **service-transactions** | 8084 | Transacciones inmobiliarias (🚧 en desarrollo) |
| ⚙️ **service-config** | 8085 | Spring Cloud Config Server (uso limitado) |
| 🗃️ **mysql-db** | 3306 | Persistencia — esquema dedicado por servicio |
| 📊 **phpmyadmin** | 8088 | Administración web de MySQL |

📖 Descripción detallada en [`docs/02-microservices.md`](docs/02-microservices.md).

## 💻 Stack tecnológico

- **Backend**: Java 17 ☕, Spring Boot 3.x (MVC, Data JPA, Security)
- **Orquestación / Contenerización**: Docker 🐳, Docker Compose
- **Microservicios**: Spring Cloud Gateway, Netflix Eureka
- **Seguridad**: JWT (con `nimbus-jose-jwt`), OAuth2 Resource Server
- **Base de Datos**: MySQL 🐬
- **Build**: Gradle 🐘
- **Documentación API**: Swagger / OpenAPI 3 (`springdoc-openapi`) 📖
- **Mapeo**: MapStruct

## 🚀 Inicio rápido

```bash
git clone https://github.com/usyeimar/pragma-power-up-home-360-platform.git
cd pragma-power-up-home-360-platform
docker-compose up -d --build
```

Una vez arriba:

- 🧭 **Eureka:** http://localhost:8761
- 🚪 **API Gateway (Swagger):** http://localhost:8080/swagger-ui.html
- 📊 **phpMyAdmin:** http://localhost:8088

📖 Guía completa en [`docs/05-getting-started.md`](docs/05-getting-started.md).

## 📚 Documentación

Toda la documentación detallada vive en [`docs/`](docs/):

| # | Sección | Sobre qué |
| --- | --- | --- |
| 01 | [Arquitectura](docs/01-architecture.md) | Diagrama, DDD, hexagonal, estructura de carpetas |
| 02 | [Microservicios](docs/02-microservices.md) | Detalle de cada servicio, puertos, esquemas BD |
| 03 | [Autenticación JWT](docs/03-authentication.md) | Flujo de emisión, validación y propagación de identidad |
| 04 | [Flujo de una solicitud](docs/04-request-flow.md) | Viaje completo de una request, paso a paso |
| 05 | [Guía de inicio rápido](docs/05-getting-started.md) | Setup detallado, logs, parada del stack |
| 06 | [Endpoints de verificación](docs/06-endpoints.md) | URLs de salud + smoke test con `curl` |

## 👤 Autor

**Yeimar Yecid Lemus Romaña** — [GitHub](https://github.com/usyeimar) · [LinkedIn](https://linkedin.com/in/usyeimar)
