import * as Joi from 'joi';

export const validationSchema = Joi.object({
  // SYSTEM
  PORT: Joi.number().required(),
  URL: Joi.string().uri().required(),
  URL_DOCS: Joi.string().uri().required(),
  ENV: Joi.string().valid('development', 'production').required(),

  // MINIO
  MINIO_ENDPOINT: Joi.string().required(),
  MINIO_PORT: Joi.number().required(),
  MINIO_USE_SSL: Joi.boolean().required(),
  MINIO_ACCESS_KEY: Joi.string().required(),
  MINIO_SECRET_KEY: Joi.string().required(),

  // DB
  DB_TYPE: Joi.string().required(),
  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().required(),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_DATABASE: Joi.string().required(),
  DB_AUTO_LOAD_ENTITIES: Joi.boolean().required(),
  DB_SYNCHRONIZE: Joi.boolean().required(),
});
