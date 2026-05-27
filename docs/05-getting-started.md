# 🚀 Guía de inicio rápido

[← Volver al README](../README.md)

## ✅ Requisitos previos

Antes de comenzar, asegúrate de tener instalados los siguientes componentes en tu máquina:

- [Docker](https://www.docker.com/get-started) & [Docker Compose](https://docs.docker.com/compose/)
- [Git](https://git-scm.com/)

## 📥 Clone the Repository

```bash
git clone https://github.com/usyeimar/pragma-power-up-home-360-platform.git
cd pragma-power-up-home-360-platform
```

## 🍄 Configurar archivo `.env` (opcional)

Puedes crear un archivo `.env` en la raíz del proyecto para personalizar variables de entorno (puertos, credenciales, etc.). Consulta `compose.yml` para ver las variables disponibles y sus valores por defecto.

## 🐳 Run the Stack

Desde la raíz del proyecto, ejecuta:

```bash
docker-compose up -d --build
```

Esto levantará:

1. **mysql-db** + **phpmyadmin** (capa de persistencia)
2. **service-discovery** (Eureka)
3. **service-config**
4. Microservicios de negocio (**service-user**, **service-home**, **service-visits**, **service-transactions**)
5. **service-gateway** (último, ya que depende de los demás)

> 💡 La primera vez tarda más porque Gradle compila cada microservicio dentro de su contenedor.

## 📡 Ver logs de los servicios

Para monitorizar un servicio específico:

```bash
docker-compose logs -f [nombre-del-servicio]
```

Ejemplo:
```bash
docker-compose logs -f service-home
```

Para ver todos los logs:

```bash
docker-compose logs -f
```

## 🛑 Detener los servicios

```bash
docker-compose down
```

Si además deseas eliminar los volúmenes de Docker (⚠️ esto borrará los datos de la BD):

```bash
docker-compose down -v
```

## ➡️ Siguiente

- [🌐 Endpoints clave para verificación →](06-endpoints.md)
