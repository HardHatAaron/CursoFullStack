// Desarrollar app
import express from "express"

// Crear app
const app = express()

// Routing
app.use("/auth", usuarioRoute)

//Definir puerto y arrancar servidor
const port = 3000
app.listen(port, () => console.log(`Server running on port ${port}`))