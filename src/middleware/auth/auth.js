export const auth = async (req, res, next) => {
    try {
        console.log('Authentification not ok');
        next();

    }
    catch (error) {

        console.log('Erreur d\'authentification:', error);
        res.status(500).json({ message: 'Erreur lors de l\'authentification.' });
    }
}