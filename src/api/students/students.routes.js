// Importation du framework express
import express from "express";
import studentController from "./students.contoller.js";
import { auth } from '../../middleware/auth/auth.js';
import validation from "./students.validation.js"


// Creer un routeur pour l'entite etudiant
const routeur = express.Router();

// Table de routage
routeur.get("/", auth, validation, studentController.selectAll);
routeur.get("/:id", auth, studentController.selectById);
routeur.get("/:id/marks/:markid", auth, studentController.selectMark);
routeur.post("/", auth, validation, studentController.insert);
routeur.put("/:id", auth, validation, studentController.update);
routeur.delete("/:d", auth, validation, studentController.del);




//exporter le routeur
export default routeur;