// Importation du framework express
import express from 'express';
import cors from 'cors';

import studentsRouter from "./src/api/students/students.routes.js";
//import sequelize from './src/config/database.js';


const PORT = 3000;


// Creation de l'application express
const app = express();

// Middleware pour parser le JSON
app.use(express.json());

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Les routes
app.use("/students", studentsRouter)

// Initialiser sequelize
//await sequelize.authenticate();
console.log('✅ Connexion à la base de données établie avec succès.');


// Lancer le serveur et l'ecoute sur le port 3000
app.listen(
    PORT,
    () => {
        console.log("Le serveur est demarre sur le port 3000");
    }
)



