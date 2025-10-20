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
        const productId = parseInt(req.params.id);

        // Interaction des données via le service
        const product = await productService.getById(productId);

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
        const productDb = await productService.add(data);

        res.status(201);
        res.location('api/product/' + productDb.id);
        res.json(productDb);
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
        const { id } = req.params;
        const data = req.body;

        const dataUpdated = await productService.update(id, data);

        if(dataUpdated) {
            res.status(200).json(dataUpdated);
        }
        else {
            res.sendStatus(404);
        }
    }
};

export default productController;