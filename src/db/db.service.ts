import { Injectable } from '@nestjs/common';
import * as pgPromise from 'pg-promise';

@Injectable()
export class DbService {
  private db: any;

  constructor() {
    const pgp = pgPromise();

    // 환경변수 확인
    const user = process.env.POSTGRES_USER;
    const password = process.env.POSTGRES_PASSWORD;
    const host = process.env.POSTGRES_HOST;
    const port = process.env.POSTGRES_PORT;
    const database = process.env.POSTGRES_DATABASE;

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
