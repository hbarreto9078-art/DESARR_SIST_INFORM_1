# Sistema de Control de Rescate Animal - API REST (Actividad #8)

Servicio web (Backend) y base de datos documental desarrollados para gestionar los casos de rescate animal de un refugio. Expone una API RESTful que permite realizar las operaciones fundamentales CRUD (Crear, Leer, Actualizar y Eliminar).

---

## Tecnologías y Dependencias

- **Entorno de ejecución:** Node.js
- **Framework web:** Express
- **Base de datos:** MongoDB Atlas
- **ODM (Modelado de datos):** Mongoose
- **Variables de entorno:** dotenv
- **Herramienta de desarrollo:** nodemon
- **Pruebas de API:** Thunder Client (VS Code)

---

## Estructura del Proyecto

```text
├── backend-rescates/
│   ├── controllers/
│   │   └── rescateController.js   # Lógica de los 5 endpoints CRUD
│   ├── models/
│   │   └── Rescate.js             # Esquema y validaciones de la colección Rescates
│   ├── routes/
│   │   └── rescates.js            # Definición de rutas HTTP
│   ├── .env                       # Variables de entorno (ignorado en Git)
│   ├── package.json               # Dependencias y scripts del proyecto
│   └── server.js                  # Punto de entrada y conexión a MongoDB
├── index.html
├── reportar.html
├── rescates.html
├── .gitignore
└── README.md
```


Campo,Tipo,Obligatorio,Valores permitidos / Notas
_id,ObjectId,Auto,Generado automáticamente por MongoDB
titulo,String,Sí,Título descriptivo del caso
descripcion,String,Sí,Detalle de la situación o del animal
categoria,String,Sí,"Perro, Gato, Silvestre"
urgencia,String,Sí,"Alta, Media, Baja (por defecto: Media)"
estado,String,No,"Rescatado, En Tratamiento, En Adopción, Adoptado (por defecto: Rescatado)"
createdAt,Date,Auto,Fecha de creación del registro
updatedAt,Date,Auto,Fecha de última modificación


Método,Endpoint,Descripción,Código esperado
GET,/,Lista todos los casos de rescate registrados,200 OK
GET,/:id,Busca un caso específico por su ID,200 OK
POST,/,Registra un nuevo animal rescatado,201 Created
PUT,/:id,Actualiza el estado o detalles de un expediente,200 OK
DELETE,/:id,Elimina un registro de rescate,200 OK


### EJEMPLO DE CUERPO JSON PARA POST
```json
{
  "titulo": "Rescate Felino Centro",
  "descripcion": "Gato atrapado en árbol alto",
  "categoria": "Gato",
  "urgencia": "Alta",
  "estado": "Rescatado"
}
```


## EJEMPLO DE CUERPO JSON PARA PUT
{
  "estado": "En Tratamiento",
  "urgencia": "Media"
}
