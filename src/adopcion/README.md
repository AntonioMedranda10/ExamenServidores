Nuevos endpoints REST (Pregunta 2)

- `DELETE /mascotas/:id` -> eliminar mascota (no permite eliminar si hay solicitudes pendientes).
- `PUT /mascotas/:id` -> ya existe: actualizar campos de mascota.
- `GET /mascotas?tipo={tipo}&estado={estado}` -> listar mascotas filtrando por `tipo` y/o `estado`.

- `GET /adoptantes/:id` -> obtener adoptante por id.
- `PUT /adoptantes/:id` -> actualizar adoptante.
- `DELETE /adoptantes/:id` -> eliminar adoptante (no permite si tiene solicitudes asociadas).

- `DELETE /solicitudes/:id` -> eliminar una solicitud.

Reglas de negocio añadidas en la Pregunta 2
- Al crear una `SolicitudAdopcion`:
	- la `Mascota` debe existir y estar en `estado: 'disponible'`.
	- no se permiten solicitudes duplicadas pendientes del mismo `Adoptante` para la misma `Mascota`.
- Al aprobar una solicitud (`PUT /solicitudes/:id/estado` con `"aprobada"`):
	- se verifica que la `Mascota` siga `disponible`.
	- la `Mascota` se marca `adoptada`.
	- las otras solicitudes pendientes para la misma mascota se marcan `rechazada` automáticamente.
- No se permite eliminar una `Mascota` si tiene solicitudes pendientes.
- No se permite eliminar un `Adoptante` si tiene solicitudes asociadas.
Módulo `adopcion` (documentación)

Propósito
 - Implementar las entidades y operaciones necesarias para modelar un flujo de adopción de mascotas.


Modelo de dominio (entidades)

- `Mascota`:
	- `id: string` (UUID generado automáticamente)
	- `nombre: string` (requerido)
	- `tipo: string` (requerido) — p.ej. `perro`, `gato`
	- `raza?: string` (opcional)
	- `edad: number` (requerido)
	- `sexo: 'M'|'F'|'U'` (requerido)
	- `descripcion?: string` (opcional)
	- `imagenes?: string[]` (opcional)
	- `estado: 'disponible'|'adoptada'|'pendiente'` (se inicializa en `disponible`)

- `Adoptante`:
	- `id: string` (UUID)
	- `nombres: string` (requerido)
	- `apellidos: string` (requerido)
	- `email: string` (requerido, validado)
	- `telefono?: string` (opcional)
	- `direccion?: string` (opcional)
	- `haTenidoMascotasAntes: boolean` (requerido)

- `SolicitudAdopcion`:
	- `id: string` (UUID)
	- `mascotaId: string` (referencia a `Mascota`)
	- `adoptanteId: string` (referencia a `Adoptante`)
	- `estado: 'pendiente'|'aprobada'|'rechazada'` (inicia en `pendiente`)
	- `createdAt: Date`
	- `notas?: string` (opcional)

Validaciones aplicadas (DTOs)
- Campos `string` validados con `@IsString()`.
- `email` validado con `@IsEmail()`.
- `edad` validado con `@IsNumber()`.
- `sexo` validado con `@IsIn(['M','F','U'])`.
- `haTenidoMascotasAntes` validado como booleano.
- `ValidationPipe` global en `src/main.ts` aplica transformación y remueve propiedades no definidas (whitelist).

Reglas de negocio principales
- Al crear una `SolicitudAdopcion`, ambas referencias (`mascotaId`, `adoptanteId`) deben existir; si no, se retorna 400.
- Cuando una solicitud cambia a `aprobada` (endpoint `PUT /solicitudes/:id/estado`), la `Mascota` relacionada pasa a `estado: 'adoptada'`.
- El almacenamiento es en memoria (arrays). Los datos se pierden al reiniciar el servidor. Esto facilita la evaluación sin requerir base de datos.

Endpoints (ruta base: `http://localhost:3000`)

- Crear mascota
	- Método: `POST /mascotas`
	- Body (JSON):
		{
			"nombre": "Luna",
			"tipo": "perro",
			"raza": "Labrador",
			"edad": 3,
			"sexo": "F",
			"descripcion": "Muy cariñosa",
			"imagenes": ["/img/1.jpg"]
		}
	- Respuesta: objeto `Mascota` con `id` y `estado: 'disponible'`.

- Listar mascotas
	- Método: `GET /mascotas`
	- Respuesta: arreglo de `Mascota`.

- Obtener mascota
	- Método: `GET /mascotas/:id`
	- Respuesta: objeto `Mascota` o `404` si no existe.

- Actualizar mascota
	- Método: `PUT /mascotas/:id`
	- Body: campos a actualizar (parcial).
	- Respuesta: `Mascota` actualizado o `404`.

- Crear adoptante
	- Método: `POST /adoptantes`
	- Body (JSON):
		{
			"nombres": "Juan",
			"apellidos": "Pérez",
			"email": "juan@example.com",
			"telefono": "0991234567",
			"direccion": "Av. Siempre Viva 123",
			"haTenidoMascotasAntes": true
		}
	- Respuesta: objeto `Adoptante` con `id`.

- Crear solicitud de adopción
	- Método: `POST /solicitudes`
	- Body:
		{
			"mascotaId": "<id_mascota>",
			"adoptanteId": "<id_adoptante>",
			"notas": "Vivo en casa con patio"
		}
	- Respuesta: objeto `SolicitudAdopcion` con `id`, `estado: 'pendiente'` y `createdAt`.

- Listar solicitudes
	- Método: `GET /solicitudes`
	- Respuesta: arreglo de `SolicitudAdopcion`.

- Obtener solicitud
	- Método: `GET /solicitudes/:id`
	- Respuesta: `SolicitudAdopcion` o `404`.

- Cambiar estado de solicitud
	- Método: `PUT /solicitudes/:id/estado`
	- Body: string con nuevo estado ("aprobada" | "rechazada" | "pendiente")
	- Respuesta: `SolicitudAdopcion` actualizada. Si se pone `aprobada`, la `Mascota` se marca como `adoptada`.

Ejemplos rápidos con `curl` (PowerShell usar `Invoke-RestMethod`)

1) Crear mascota
```
curl -X POST http://localhost:3000/mascotas -H "Content-Type: application/json" -d '{"nombre":"Luna","tipo":"perro","edad":3,"sexo":"F"}'
```

2) Crear adoptante
```
curl -X POST http://localhost:3000/adoptantes -H "Content-Type: application/json" -d '{"nombres":"Juan","apellidos":"Pérez","email":"juan@example.com","haTenidoMascotasAntes":true}'
```

3) Crear solicitud
```
curl -X POST http://localhost:3000/solicitudes -H "Content-Type: application/json" -d '{"mascotaId":"<ID_MASCOTA>","adoptanteId":"<ID_ADOPTANTE>","notas":"Vivo en casa con patio"}'
```

4) Aprobar solicitud (ejemplo)
```
curl -X PUT http://localhost:3000/solicitudes/<ID_SOLICITUD>/estado -H "Content-Type: application/json" -d '"aprobada"'
```

Errores comunes y códigos HTTP
- `400 Bad Request`: validaciones DTO fallidas o referencias faltantes (mascota/adoptante no encontrados al crear solicitud).
- `404 Not Found`: recurso no encontrado en `GET /mascotas/:id` o `GET /solicitudes/:id`.

Cómo ejecutar el módulo localmente

1) Instalar dependencias (ya ejecutado en el repo):
```powershell
cd 'C:\Users\antonio medranda\Desktop\examenservidor\examen-backend'
npm install
```

2) Ejecutar en modo desarrollo:
```powershell
npm run start:dev
```

3) Probar con `curl`, `Postman` o `Insomnia` usando las rutas arriba.

Notas y mejoras futuras (sugerencias)
- Persistencia: migrar a SQLite + TypeORM o PostgreSQL para guardar datos entre reinicios.
- Autenticación: agregar control de acceso para acciones administrativas (aprobar solicitudes).
- Subida de imágenes: implementar endpoint para subir imágenes y almacenarlas en disco o S3.
- Tests: agregar pruebas unitarias e2e para validar el flujo.

Contacto técnico
- Autor: Entrega del examen — módulo implementado como ejemplo. Puedes presentarlo al ingeniero encargado y mostrar los endpoints y resultados con Postman.

Colección Postman
 - He incluido una colección de Postman con peticiones de ejemplo en `postman/Adopcion.postman_collection.json`.
 - Para importarla en Postman: `File -> Import -> Upload Files` y selecciona el archivo.
 - La colección usa la variable `{{baseUrl}}` (por defecto `http://localhost:3000`). Asegúrate de tener el servidor levantado antes de ejecutar las peticiones.

