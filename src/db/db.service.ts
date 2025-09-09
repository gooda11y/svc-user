import { Injectable } from '@nestjs/common';
import * as pgPromise from 'pg-promise';

@Injectable()
export class DbService {
  private db: any;

  constructor() {
    const pgp = pgPromise();

    // 환경변수 확인
    const user = process.env.POSTGRES_USER || 'postgres';
    const password = process.env.POSTGRES_PASSWORD || 'password';
    const host = process.env.POSTGRES_HOST || 'localhost';
    const port = process.env.POSTGRES_PORT || '5432';
    const database = process.env.POSTGRES_DATABASE || 'employee_db';

    console.log('Database connection config:', {
      user,
      password: '***',
      host,
      port,
      database,
    });

    const cn = {
      connectionString: `postgres://${user}:${password}@${host}:${port}/${database}`,
    };

    try {
      this.db = pgp(cn);
      console.log('Database connection established successfully');
    } catch (error) {
      console.error('Database connection failed:', error);
      throw error;
    }
  }

  getDb() {
    return this.db;
  }
}
