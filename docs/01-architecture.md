# 🏗️ Arquitectura

[← Volver al README](../README.md)

Home360 se construye sobre una **arquitectura de microservicios** que aplica los principios de **Diseño Orientado al Dominio (DDD)** con una estructura **Hexagonal (Puertos y Adaptadores)**. La meta: modularidad, escalabilidad y mantenibilidad.

## 🧭 Resumen general

**Home360** es una solución integral para la gestión de propiedades inmobiliarias. El sistema se descompone en varios microservicios especializados, cada uno manejando un aspecto específico del dominio:

- **Gestión de Usuarios y Autenticación**
- **Administración de Propiedades e Imágenes**
- **Gestión de Visitas** (en desarrollo)
- **Procesamiento de Transacciones** (en desarrollo)

La comunicación entre el cliente y los servicios se centraliza a través de un **API Gateway**, y los servicios se registran y descubren dinámicamente usando **Netflix Eureka**. La persistencia de datos se maneja con **MySQL**, con esquemas dedicados por servicio.

## 🏗️ Diagrama de arquitectura

Un vistazo general de cómo interactúan los componentes principales:

```
+-----------+      +---------------------+      +-------------------------+      +---------------------+      +-----------------+
|  Usuario  |----->|     API Gateway     |----->|   Service Discovery     |<---->|    Microservicio    |----->| Base de Datos   |
| (Cliente) |      | (service-gateway)   |      |   (service-discovery)   |      | (ej: service-home)  |      | (mysql-db)      |
+-----------+      +---------------------+      +-------------------------+      +---------------------+      +-----------------+
      ^                        |                                                            |                        |
      |                        |                                                            |                        |
      +------------------------+----------------------Respuesta-----------------------------+------------------------+
```

## 🧩 Arquitectura Hexagonal por microservicio

Cada microservicio sigue la separación clásica de capas hexagonales:

```
src/main/java/com/pragma/home360/<service>/
├── application/      # DTOs, Mappers de Aplicación, Servicios de Aplicación (casos de uso)
├── domain/           # Modelos de Dominio, Puertos (Interfaces), reglas de negocio
└── infrastructure/   # Endpoints REST, Adaptadores de Persistencia (JPA Entities, Repositories)
```

Esto permite que la lógica de dominio quede aislada de detalles técnicos (HTTP, JPA, JWT) y se pueda testear de forma independiente.

## 📂 Estructura del repositorio

```
├── 🐳 compose.yml             # Orquestación de todos los servicios Docker
├── 📜 init-db.sql             # Script SQL inicial para la BD
├── 📄 README.md               # Entrada principal
├── 📚 docs/                   # Documentación por secciones
├── ⚙️ service-config/         # Spring Cloud Config Server
├── 🧭 service-discovery/      # Netflix Eureka Server
├── 🚪 service-gateway/        # Spring Cloud API Gateway
├── 🏠 service-home/           # Microservicio de Propiedades
│   ├── src/main/java/com/pragma/home360/home/
│   │   ├── application/  # DTOs, Mappers de Aplicación, Servicios de Aplicación
│   │   ├── domain/       # Modelos de Dominio, Puertos (Interfaces), Casos de Uso
│   │   └── infrastructure/ # Endpoints REST, Adaptadores de Persistencia (JPA Entities, Repositories)
│   ├── build.gradle
│   └── Dockerfile
├── 💸 service-transactions/   # Microservicio de Transacciones (en desarrollo)
├── 👤 service-user/           # Microservicio de Usuarios y Autenticación
└── 🚶 service-visits/         # Microservicio de Visitas (en desarrollo)
└── 🖼️ uploads/                # Directorio en el host para imágenes (montado en service-home)
    └── property-images/
```

## ➡️ Siguiente

- [⚙️ Descripción detallada de cada microservicio →](02-microservices.md)
