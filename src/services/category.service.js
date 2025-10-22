import db from '../models/index.js';

const categoryService = {
    getAll: async () => {
        return await db.Category.findAll();
    },

    getById: async (id) => {
        const fromDb = await db.Category.findOne({
            where: { id: id }
        });
        return fromDb;
    },

    add: async (data) => {
        const newEntity = {
            name: data.name
        }

        const entityCreated = await db.Category.create(newEntity);

        return entityCreated;
    },

    update: async (id, data) => {
        const [nbRow] = await db.Category.update(data, {
            where : { id },
            returning: true // uniquement en sql server et postgresql
        });
        
        if(nbRow === 1) {
            return await categoryService.getById(id);
        }
        return null;
    },  
    delete: async (id) => {
        const nbRowDeleted = await db.Category.destroy({
            where : { id }
        });

        return nbRowDeleted === 1;
    },
    addProduct: async(categoryId, productId) => {
         const category = await db.Category.findByPk(categoryId);
        if (!category) {
            throw new Error('CATEGORY_NOT_FOUND');
        }

        // Récupération du produit
        const product = await db.Product.findByPk(productId);
        if (!product) {
            throw new Error('PRODUCT_NOT_FOUND');
        }

        // Association Many-to-Many
        await category.addProduct(product);

        return { category, product };
    },
    getProducts: async (categoryId) => {
        const products = await db.Category.findOne({
            include: [
                {
                    model: db.Product,
                    as: 'products'
                }
            ],
            where: { id: categoryId }
        });

        return products;
    }
};

export default categoryService;