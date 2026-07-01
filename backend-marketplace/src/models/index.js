const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const Product = require('./Product');
const Role = require('./Role');
const User = require('./User');
const Category = require('./Category');

Role.hasMany(User, { foreignKey: 'RoleId' });
User.belongsTo(Role, { foreignKey: 'RoleId' });

Category.hasMany(Product, { foreignKey: 'CategoryId' });
Product.belongsTo(Category, { foreignKey: 'CategoryId' });

const seedInitialData = async () => {
    const [adminRole] = await Role.findOrCreate({
        where: { nombre: 'ADMIN' }
    });

    const [customerRole] = await Role.findOrCreate({
        where: { nombre: 'CUSTOMER' }
    });

    const adminPassword = await bcrypt.hash('Admin123', 10);
    const customerPassword = await bcrypt.hash('Customer123', 10);

    await User.findOrCreate({
        where: { email: 'admin@marketplace.com' },
        defaults: {
            nombre: 'Administrador',
            email: 'admin@marketplace.com',
            password: adminPassword,
            RoleId: adminRole.id
        }
    });

    await User.findOrCreate({
        where: { email: 'customer@marketplace.com' },
        defaults: {
            nombre: 'Cliente',
            email: 'customer@marketplace.com',
            password: customerPassword,
            RoleId: customerRole.id
        }
    });

    const [tecnologia] = await Category.findOrCreate({
        where: { nombre: 'Tecnología' }
    });

    const [accesorios] = await Category.findOrCreate({
        where: { nombre: 'Accesorios' }
    });

    const [hogar] = await Category.findOrCreate({
        where: { nombre: 'Hogar' }
    });

    const productCount = await Product.count();

    if (productCount === 0) {
        await Product.bulkCreate([
            {
                nombre: 'Laptop Lenovo IdeaPad',
                precio: 2499.90,
                descripcion: 'Laptop para estudio y trabajo con buen rendimiento',
                CategoryId: tecnologia.id,
                imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'
            },
            {
                nombre: 'Mouse Logitech Inalámbrico',
                precio: 89.90,
                descripcion: 'Mouse ergonómico inalámbrico para oficina',
                CategoryId: accesorios.id,
                imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db'
            },
            {
                nombre: 'Lámpara LED de Escritorio',
                precio: 119.90,
                descripcion: 'Lámpara moderna para escritorio y estudio',
                CategoryId: hogar.id,
                imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c'
            }
        ]);
    }
};

module.exports = {
    sequelize,
    Product,
    Role,
    User,
    Category,
    seedInitialData
};