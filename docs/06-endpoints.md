# 🌐 Endpoints clave para verificación

[← Volver al README](../README.md)

Una vez levantada la stack con `docker-compose up -d --build`, estos son los endpoints que te confirman que todo está funcionando.

## 🔍 Endpoints de inspección

| Servicio | URL | Para qué sirve |
| --- | --- | --- |
| **Dashboard de Eureka** | http://localhost:8761 | Ver qué microservicios están registrados y saludables |
| **API Gateway · Swagger UI** | http://localhost:8080/swagger-ui.html | Documentación consolidada de todas las APIs de negocio |
| **phpMyAdmin** | http://localhost:8088 | Administración web de MySQL |

## 🧪 Smoke test rápido

Una secuencia simple para verificar que el stack está saludable:

```bash
# 1. Eureka responde
curl -i http://localhost:8761/actuator/health

# 2. Gateway responde
curl -i http://localhost:8080/actuator/health

# 3. Registro de usuario (sign-up) — emite JWT
curl -X POST http://localhost:8080/api/v1/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Password123!","firstName":"Test","lastName":"User"}'

# 4. Login (sign-in) — recupera JWT
curl -X POST http://localhost:8080/api/v1/auth/sign-in \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Password123!"}'
```

## 📚 Documentación de APIs

La instancia de **Swagger UI agregada por el Gateway** consolida los endpoints de todos los microservicios disponibles. Desde ella puedes:

- Explorar todos los endpoints por servicio
- Probar peticiones directamente desde el navegador
- Ver schemas de request/response

## ➡️ Volver

- [📄 README principal →](../README.md)
