import shopService from '../services/shop.service.js';
import productService from '../services/product.service.js';

const shopController = {
    getAll: async (req, res) => {
        // Interaction des données via le service
        const shops = await shopService.getAll();
        
        // Renvoi des données sous le format JSON
        // res.send(JSON.stringify(shops));
        res.json(shops);
    },
    getById: async (req,res)=>{
        // Donnée de la requete
        const id = parseInt(req.params.shopId);

        // Interaction des données via le service
        const shop = await shopService.getById(id);

        // Si aucun produit trouvé
        if(!shop) {
            res.status(404);
            res.json({message:'magasin non trouvé'});
            return;
        }

        // Si un produit est trouvé
        res.json(shop);
    },
    add: async (req,res)=>{
        const data = req.body;
        const fromDb = await shopService.add(data);

        res.status(201);
        res.location('api/shop/' + fromDb.id);
        res.json(fromDb);
    },
    delete: async (req, res) => {
        const { id } = req.params;
        const isDeleted = await shopService.delete(id);

        if(isDeleted) {
            res.sendStatus(204);
        }
        else {
            res.sendStatus(404);
        }
    },
    update: async (req,res)=>{
        const id = parseInt(req.params.shopId);
        const data = req.body;

        const oldData = await shopService.getById(id);

        if (!oldData) {
            res.status(404);
            res.json({message:'magasin non trouvé'});
            return;
        }

        try {
            const dataUpdated = await shopService.update(id, data);
            res.status(200);
            res.json(dataUpdated);
        }
        catch(exeception){
            res.status(400);
            res.json(exeception);
        }
    },
    patch: async (req,res) => {
        const id = parseInt(req.params.shopId);
        const oldData = await shopService.getById(id);
        
        if (!oldData) {
            res.sendStatus(404);
            return;
        }

        const data = req.body;

        try {
            const dataUpdated = await shopService.update(id, data);
            res.status(200);
            res.json(dataUpdated);
        }
        catch(exeception){
            res.status(400);
            res.json({message: exeception.message});
        }
    },
    addProduct:async (req, res) => {
        try {
            const shopId = parseInt(req.params.shopId);
            const productId = parseInt(req.params.productId);

            const { shop, product } = await shopService.addProduct(shopId, productId);

            return res.status(200).json({
            message: `Produit ${product.name} a été ajoué à ${shop.name} avec succés!`,
            });
        } catch (error) {
            console.error(error);

            switch (error.message) {
            case 'SHOP_NOT_FOUND':
                return res.status(404).json({ message: 'Magasin non trouvé' });
            case 'PRODUCT_NOT_FOUND':
                return res.status(404).json({ message: 'Produit non trouvé' });
            default:
                return res.status(500).json({ message: 'Server error', error: error.message });
            }
        }
    },
    getProducts: async (req,res) => {
        try {
            const shopId = parseInt(req.params.shopId);

            const products = await shopService.getProducts(shopId);
            return res.status(200).json(products);
        } catch (error) {
            console.error(error);

            switch (error.message) {
            case 'SHOP_NOT_FOUND':
                return res.status(404).json({ message: 'Magasin non trouvé' });
            default:
                return res.status(500).json({ message: 'Server error', error: error.message });
            }
        }
    }
};

export default shopController;