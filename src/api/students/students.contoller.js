import usersProfiles from "./students.model.js";



/**
 * @route GET /api/students
 * @description Récupérer tous les étudiants
 */
const selectAll = (req, res) => {
    console.log("Student controller - select all");
    console.log("Parametres de la requetes", JSON.stringify(req.query));
    try {
        res.status(200).json(
            {
                message: "Student controller - select all",
                limit: req.query.limit,
                data: usersProfiles.slice(0, req.query.limit)
            }
        );
    } catch (error) {
        // status HTTP 500 
        // Le serveur a échoué à remplir une requête apparemment valide : Erreur interne.
        res.json({ "message": "erreur interne", 'error': error });
    }

}

/**
 * @route GET /api/students/:id
 * @description Récupérer un étudiant par ID
 */
const selectById = (req, res) => {
    // Pour récupérer les paramètres de la requête, utilisez la propriété params de l’objet req
    console.log("Students controller / select by id , id =", req.params);
    res.status(200).json({ 'message': 'etudiant id : ' + req.params.id, 'data': usersProfiles[req.params.id] });
}

/**
 * @route POST /api/students
 * @description Ajouter un étudiant
 */
const insert = (req, res) => {
    console.log("Students controller / insert data =", req.body)
    usersProfiles.push(req.body)
    usersProfiles[usersProfiles.length - 1].id = usersProfiles.length - 1

    res.status(201).json({ message: "Dossier cree pour l'etudiant : " + req.body.email });
}

/**
 * @route PUT /api/students/:id
 * @description Modifier un étudiant
 */
const update = (req, res) => {
    console.log("Students controller / get by id , id =", req.params.id)
    usersProfiles[req.params.id] = req.body;
    usersProfiles[req.params.id].id = req.params.id;

    res.json({ 'message': 'etudiant modifie id : ' + req.params.id, 'data': usersProfiles[req.params.id] })
}

/**
 * @route DELETE /api/students/:id
 * @description Supprimer un étudiant
 */
const del = (req, res) => {
    console.log("Students controller / get by id , id =", req.params.id)
    res.json({ 'message': 'etudiant id : ' + req.params.id, 'data': usersProfiles[req.params.id] })
}

const selectMark = (req, res) => {
    console.log("Students controller / get by id , id =", req.params)
    res.json({ 'message': 'etudiant id : ' + req.params.id, 'data': usersProfiles[req.params.id] })
}
export default { selectAll, selectById, insert, update, del, selectMark }