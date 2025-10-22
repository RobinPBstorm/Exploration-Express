'use strict';
import express from 'express';
import morgan from 'morgan';
import db from './models/index.js';
import apiRouter from './routers/index.js';

//! Variable d'environnement
const { PORT, NODE_ENV } = process.env;

//! Créer le WebServer
const app = express();

//! Configuration (Middleware)
//  - Gestion des données JSON (pour les POST, PUT, PATCH)
app.use(express.json());

// Initialisation de la base de donnée
// - Test de connection
db.sequelize.authenticate()
    .then(() => console.log('Connection DB : OK'))
    .catch((error) => console.log('Connection DB : Error', error));

// Sync between models and database (Required DDL right)
if (NODE_ENV !== 'production') {
    db.sequelize.sync({
        // force
        alter: true
    });
}

//! Middleware
app.use(morgan('tiny'));

//! Routing
app.use('/public', express.static('public'));

//! Routing
//  - Direct (Idéal pour des petites applications et des prototypes)
app.get('{/v1}/exemple-optionnel', (req, res) => {
    //? Exemple de parametre de route via un segement optionnel
    // Exemple d'url : http://localhost:8080/v1/exemple-optionnel
    //                 http://localhost:8080/exemple-optionnel

    res.send('Segement optionnel !')
});


//  - Via un Router

// sans fichier index.js dans ./router:
// app.use('/demo', demoRouter);
// app.use('/api/product',productRouter);
// app.use('/api/shop',shopRouter);

// avec fichier index.js dans ./router:
app.use(apiRouter);



//! Faire écouter un port au WebServer
app.listen(PORT, (err)=> {
    if(err) {
        console.log('Erreur lors du lancement du WebServer');
        console.log(err);
        process.exit();
    }

    console.log(`PORT : ${PORT} NODE_ENV: ${NODE_ENV}`);
    
}
)