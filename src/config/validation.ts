import * as Joi from 'joi';

export const validationSchema = Joi.object({
    //SYSTEM
    PORT: Joi.required(),
    URL: Joi.required(),
    URL_DOCS: Joi.required(),
    ENV: Joi.required().valid('development', 'production'),

    //MINIO
    MINIO_ENDPOINT: Joi.required(),
    MINIO_PORT: Joi.required(),
    MINIO_USE_SSL: Joi.required(),
    MINIO_ACCESS_KEY: Joi.required(),
    MINIO_SECRET_KEY: Joi.required(),

    //DB
    DB_TYPE: Joi.required(),
    DB_HOST: Joi.required(),
    DB_PORT: Joi.required(),
    DB_USERNAME: Joi.required(),
    DB_PASSWORD: Joi.required(),
    DB_DATABASE: Joi.required(),
    DB_AUTO_LOAD_ENTITIES: Joi.required(),
    DB_SYNCHRONIZE: Joi.required(),
});