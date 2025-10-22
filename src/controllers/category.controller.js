import categoryService from '../services/category.service.js';
import productService from '../services/product.service.js';

const categoryController = {
    getAll: async (req, res) => {
        // Interaction des données via le service
        const categorys = await categoryService.getAll();
        
        // Renvoi des données sous le format JSON
        // res.send(JSON.stringify(categorys));
        res.json(categorys);
    },
    getById: async (req,res)=>{
        // Donnée de la requete
        const id = parseInt(req.params.categoryId);

        // Interaction des données via le service
        const category = await categoryService.getById(id);

        // Si aucun produit trouvé
        if(!category) {
            res.status(404);
            res.json({message:'Catégory non trouvé'});
            return;
        }

        // Si un produit est trouvé
        res.json(category);
    },
    add: async (req,res)=>{
        const data = req.body;
        const fromDb = await categoryService.add(data);

        res.status(201);
        res.location('api/category/' + fromDb.id);
        res.json(fromDb);
    },
    delete: async (req, res) => {
        const { id } = req.params;
        const isDeleted = await categoryService.delete(id);

        if(isDeleted) {
            res.sendStatus(204);
        }
        else {
            res.sendStatus(404);
        }
    },
    update: async (req,res)=>{
        const id = parseInt(req.params.categoryId);
        const data = req.body;

        const oldData = await categoryService.getById(id);

        if (!oldData) {
            res.status(404);
            res.json({message:'Catégory non trouvé'});
            return;
        }

        try {
            const dataUpdated = await categoryService.update(id, data);
            res.status(200);
            res.json(dataUpdated);
        }
        catch(exeception){
            res.status(400);
            res.json(exeception);
        }
    },
    patch: async (req,res) => {
        const id = parseInt(req.params.categoryId);
        const oldData = await categoryService.getById(id);
        
        if (!oldData) {
            res.sendStatus(404);
            return;
        }

        const data = req.body;

        try {
            const dataUpdated = await categoryService.update(id, data);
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
            const categoryId = parseInt(req.params.categoryId);
            const productId = parseInt(req.params.productId);

            const { category, product } = await categoryService.addProduct(categoryId, productId);

            return res.status(200).json({
            message: `Produit ${product.name} a été ajoué à ${category.name} avec succés!`,
            });
        } catch (error) {
            console.error(error);

            switch (error.message) {
            case 'CATEGORY_NOT_FOUND':
                return res.status(404).json({ message: 'Catégory non trouvé' });
            case 'PRODUCT_NOT_FOUND':
                return res.status(404).json({ message: 'Produit non trouvé' });
            default:
                return res.status(500).json({ message: 'Server error', error: error.message });
            }
        }
    },
    getProducts: async (req,res) => {
        try {
            const categoryId = parseInt(req.params.categoryId);

            const products = await categoryService.getProducts(categoryId);
            return res.status(200).json(products);
        } catch (error) {
            console.error(error);

            switch (error.message) {
            case 'CATEGORY_NOT_FOUND':
                return res.status(404).json({ message: 'Catégory non trouvé' });
            default:
                return res.status(500).json({ message: 'Server error', error: error.message });
            }
        }
    }
};

export default categoryController;