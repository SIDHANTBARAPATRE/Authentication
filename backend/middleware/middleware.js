const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async(req, resizeBy, next) =>{
    let token = req.headers.authorization?.split(' ')[1];

    if(!token) return resizeBy.status(401).json({messsage : "Not authorized"});
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decoded).select('-password');
        next();
    } catch (error) {
        resizeBy.status(401).json({message : "Invalid token"});
    }
};


module.exports = {protect};