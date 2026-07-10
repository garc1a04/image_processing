export default () => ({
  system: {
    port: process.env.PORT,
    url: process.env.URL,
    url_docs: process.env.URL_DOCS,
    env: process.env.ENV,
  },
  minio: {
    endpoint: process.env.MINIO_ENDPOINT,
    port: parseInt(process.env.MINIO_PORT!, 10),
    useSSL: process.env.MINIO_USE_SSL === 'true',
    accessKey: process.env.MINIO_ACCESS_KEY,
    secretKey: process.env.MINIO_SECRET_KEY,
    bucket_name: process.env.MINIO_BUCKET_NAME,
  },
  postgres: {
    type: process.env.DB_TYPE,
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT!, 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    auto_load_entities: process.env.DB_AUTO_LOAD_ENTITIES === 'true',
    synchronize: process.env.DB_SYNCHRONIZE === 'true',
  },
});
