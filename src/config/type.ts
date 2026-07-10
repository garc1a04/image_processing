export interface SystemConfig {
  port: number;
  url: string;
  url_docs: string;
  env: string;
}

export interface MinioConfig {
  endpoint: string;
  port: number;
  useSSL: boolean;
  accessKey: string;
  secretKey: string;
  bucket_name: string;
}

export interface postgresConfig {
  type: 'postgres' | 'mysql' | 'mariadb' | 'sqlite';
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  auto_load_entities: boolean;
  synchronize: boolean;
}

export interface Config {
  system: SystemConfig;
  minio: MinioConfig;
  postgres: postgresConfig;
}
