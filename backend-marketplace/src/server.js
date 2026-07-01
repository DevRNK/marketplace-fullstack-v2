const app = require('./app');
const { sequelize, seedInitialData } = require('./models');
require('dotenv').config();

const PORT = process.env.PORT || 3001;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexión a la base de datos establecida');

        await sequelize.sync({ alter: true });
        console.log('Modelos sincronizados');

        await seedInitialData();
        console.log('Datos iniciales cargados');

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
};

startServer();