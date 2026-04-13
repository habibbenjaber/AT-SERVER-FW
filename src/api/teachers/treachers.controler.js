const getAll = (req, res) => {
    console.log("Student controller / get all")
    res.json({ "message": "liste des etudiants", 'data': usersProfiles })
}

export default { getAll, getById }