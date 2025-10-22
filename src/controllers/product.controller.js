import productService from '../services/product.service.js';

const productController = {
    getAll: async (req, res) => {
        // Interaction des données via le service
        const products = await productService.getAll();
        
        // Renvoi des données sous le format JSON
        // res.send(JSON.stringify(products));
        res.json(products);
    },
    getById: async (req,res)=>{
        // Donnée de la requete
        const id = parseInt(req.params.id);

        // Interaction des données via le service
        const product = await productService.getById(id);

        // Si aucun produit trouvé
        if(!product) {
            res.sendStatus(404);
            return;
        }

        // Si un produit est trouvé
        res.json(product);
    },
    add: async (req,res)=>{
        const data = req.body;
        const fromDb = await productService.add(data);

        res.status(201);
        res.location('api/product/' + fromDb.id);
        res.json(fromDb);
    },
    delete: async (req, res) => {
        const { id } = req.params;
        const isDeleted = await productService.delete(id);

        if(isDeleted) {
            res.sendStatus(204);
        }
        else {
            res.sendStatus(404);
        }
    },
    update: async (req,res)=>{
        //ou const id = parseInt(req.params.id);
        const { id } = req.params;
        const data = req.body;

        const oldData = await productService.getById(id);

        if (!oldData) {
            res.status(404);
            res.json({message:'produit non trouvé'});
            return;
        }

        try {
            const dataUpdated = await productService.update(id, data);
            res.status(200);
            res.json(dataUpdated);
        }
        catch(exeception){
            res.status(400);
            res.json(exeception);
        }
    },
    patch: async (req,res) => {
        const id = parseInt(req.params.id);
        const oldData = await productService.getById(id);
        
        if (!oldData) {
            res.sendStatus(404);
            return;
        }

        const data = req.body;

        try {
            const dataUpdated = await productService.update(id, data);
            res.status(200);
            res.json(dataUpdated);
        }
        catch(exeception){
            res.status(400);
            res.json({message: exeception.message});
        }
    }
};

export default productController;