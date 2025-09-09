import { Injectable } from '@nestjs/common';
import { DbService } from './db/db.service';

@Injectable()
export class EmployeeRepository {
  constructor(private readonly dbService: DbService) {}

  async getEmployeeInfo(employeeId: string): Promise<any> {
    const db = this.dbService.getDb();

    const result = await db.one(
      `
        SELECT count(1) cnt, "companyCode", "companyName", "employeeNumber", "departmentCode", "departmentName" 
        FROM "public"."EmployeeInfo" 
        WHERE "employeeId" = $1 
        GROUP BY "companyCode", "companyName", "employeeNumber", "departmentCode", "departmentName"
      `,
      [employeeId],
    );

    return result;
  }
}
