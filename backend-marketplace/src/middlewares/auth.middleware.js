const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');

const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'Token no proporcionado',
                data: null
            });
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Formato de token inválido',
                data: null
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findByPk(decoded.id, {
            include: {
                model: Role,
                attributes: ['nombre']
            },
            attributes: ['id', 'nombre', 'email', 'RoleId']
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Usuario no válido',
                data: null
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token inválido o expirado',
            data: null
        });
    }
};

const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        const userRole = req.user?.Role?.nombre;

        if (!roles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                message: 'No tiene permisos para acceder a esta ruta',
                data: null
            });
        }

        next();
    };
};

module.exports = {
    authenticateToken,
    authorizeRoles
};