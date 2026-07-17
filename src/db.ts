// Deprecated when using TypeORM; keep for compatibility if needed.
import { Pool } from 'pg';
import { dbConfig } from './config';

const pool = new Pool({
  host: dbConfig.host,
  database: dbConfig.database,
  user: dbConfig.user,
  password: dbConfig.password,
  port: dbConfig.port,
});

//export default pool;
