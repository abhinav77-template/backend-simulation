const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // BUG 1: JWT middleware incorrectly reads the Authorization header
    // It expects the token to be the entire header value, or doesn't strip "Bearer "
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    try {
        // Should be: token.split(' ')[1] if using Bearer scheme
        // But here we attempt to verify the entire header string or assume it's just the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};
