const { ZodError } = require('zod');

/**
 * Zod validation middleware factory.
 * Usage: validate(zodSchema) — validates req.body against the schema.
 */
const validate = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
        if (error instanceof ZodError) {
            const messages = error.errors.map(
                (e) => `${e.path.join('.')}: ${e.message}`
            );
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: messages,
            });
        }
        next(error);
    }
};

module.exports = validate;
