const validation = async (req, res, next) => {
    try {
        console.log('validation  ok');
        next();
        // 400 Bad Request : La syntaxe de la requête est erronée.
        //res.status(400).json({ message: 'Erreur lors de validation' });

    }
    catch (error) {

        console.log('Erreur de validation:', error);
        res.status(500).json({ message: 'Erreur lors de validation' });
    }
}

export default validation;