# 🌊 Flujo de una solicitud típica

[← Volver al README](../README.md)

Este es el viaje típico de una solicitud desde el usuario hasta la base de datos y de regreso.

## 1. 🌐 Inicio de la solicitud (Usuario/Cliente)

- Un usuario interactúa con la aplicación cliente (navegador web, aplicación móvil).
- La aplicación cliente genera una solicitud HTTP/S dirigida al punto de entrada (ej: `GET /api/v1/properties`, `POST /api/v1/auth/sign-in`).

## 2. 🚪 Recepción en el API Gateway (service-gateway - Puerto 8080)

- Todas las solicitudes externas ingresan a través del API Gateway.

## 3. 🚦 Enrutamiento

El Gateway determina a qué microservicio interno debe dirigir la solicitud basándose en la ruta y la configuración.

## 4. 🛡️ Validación de seguridad (JWT)

- Si la ruta está protegida, el Gateway verifica la presencia y validez de un Token JWT en la cabecera `Authorization`.
- Valida la firma y la fecha de expiración del token. Si no es válido, la solicitud es rechazada (ej: `401 Unauthorized` o `403 Forbidden`).

## 5. 👤 Propagación de identidad

Si el JWT es válido, el filtro `ClaimsToHeadersFilter` extrae claims relevantes (ej: `userId`, `roles`) y los añade como cabeceras (`X-User-Id`, `X-User-Roles`) a la solicitud antes de reenviarla.

## 6. 📖 Agregación de documentación

El Gateway también expone la interfaz de Swagger UI consolidada.

## 7. 🧭 Descubrimiento del servicio (service-discovery - Eureka Server - Puerto 8761)

- Antes de reenviar la solicitud, el API Gateway (y cualquier microservicio que necesite comunicarse con otro) consulta al Service Discovery (Eureka).
- Eureka proporciona la ubicación de red (dirección IP y puerto) de una instancia disponible del microservicio destino.

## 8. 🧩 Procesamiento en el microservicio específico (ej: service-home - Puerto 8082)

- La solicitud, enriquecida con las cabeceras de identidad si aplica, llega al microservicio correspondiente.

## 9. 🧠 Lógica de dominio y aplicación

- El controlador REST del microservicio recibe la solicitud.
- Se invocan los servicios de aplicación, que orquestan los casos de uso del dominio.
- Se utilizan los modelos de dominio y los puertos (interfaces) definidos en la arquitectura hexagonal.

## 10. 🔐 Autorización granular (opcional)

El microservicio puede usar las cabeceras `X-User-Id` y `X-User-Roles` para lógicas de autorización más específicas.

## 11. 🗃️ Interacción con la base de datos (mysql-db - Puerto 3306 en host)

- El adaptador de persistencia del microservicio (implementando un puerto de repositorio) interactúa con la base de datos MySQL.
- Se realizan operaciones CRUD sobre el esquema dedicado del servicio.
- Se utilizan entidades JPA y repositorios Spring Data JPA.

## 12. ↩️ Generación y retorno de la respuesta

- El microservicio procesa la solicitud y genera una respuesta (ej: datos de propiedades en JSON, un nuevo JWT).
- La respuesta viaja de regreso al API Gateway.

## 13. ↪️ Entrega de la respuesta al cliente

- El API Gateway recibe la respuesta del microservicio.
- Puede realizar transformaciones adicionales mínimas si es necesario.
- Finalmente, el API Gateway envía la respuesta HTTP/S de vuelta al cliente original.

## 🤔 Consideraciones adicionales del flujo

- **⚙️ Configuración Centralizada (service-config - Puerto 8085)**: Podría ser consultado por los microservicios al arrancar para obtener su configuración externa.
- **🤝 Comunicación Inter-Servicios**: Si un microservicio necesita datos de otro, sigue un flujo similar: Microservicio A → Service Discovery → Microservicio B → Base de Datos de B → Respuesta a Microservicio A.
- **❗ Manejo de Errores**: Cada componente es responsable de manejar errores. El API Gateway puede estandarizar los formatos de error.

## ➡️ Siguiente

- [🚀 Guía de inicio rápido →](05-getting-started.md)
