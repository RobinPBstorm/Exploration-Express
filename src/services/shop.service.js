import db from '../models/index.js';

const shopService = {
    getAll: async () => {
        return await db.Shop.findAll();
    },

    getById: async (id) => {
        const fromDb = await db.Shop.findOne({
            where: { id: id }
        });
        return fromDb;
    },

    add: async (data) => {
        const newEntity = {
            name: data.name,
            ref: data.ref,
            price: data.price
        }

        const entityCreated = await db.Shop.create(newEntity);

        return entityCreated;
    },

    update: async (id, data) => {
        const [nbRow] = await db.Shop.update(data, {
            where : { id },
            returning: true // uniquement en sql server et postgresql
        });
        
        if(nbRow === 1) {
            return await shopService.getById(id);
        }
        return null;
    },  
    delete: async (id) => {
        const nbRowDeleted = await db.Shop.destroy({
            where : { id }
        });

        return nbRowDeleted === 1;
    },
    addProduct: async(shopId, productId) => {
         const shop = await db.Shop.findByPk(shopId);
        if (!shop) {
            throw new Error('SHOP_NOT_FOUND');
        }

        // Récupération du produit
        const product = await db.Product.findByPk(productId);
        if (!product) {
            throw new Error('PRODUCT_NOT_FOUND');
        }

        // Association Many-to-Many
        await shop.addProduct(product);

        return { shop, product };
    },
    getProducts: async (shopId) => {
        const products = await db.Shop.findOne({
            include: [
                {
                    model: db.Product,
                    as: 'products'
                }
            ],
            where: { id: shopId }
        });

        return products;
    }
};

export default shopService;