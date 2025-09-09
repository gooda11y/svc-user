import { Injectable } from '@nestjs/common';
import { EmployeeRepository } from './employee.repository';
import {
  GetEmployeeResponse,
  EmployeeInfo,
} from './interfaces/employee.interface';
import { GetEmployeeDto } from './dto/employee.dto';

@Injectable()
export class EmployeeService {
  constructor(private readonly employeeRepository: EmployeeRepository) {}

  async getEmployeeInfo(dto: GetEmployeeDto): Promise<GetEmployeeResponse> {
    try {
      const employeeData = await this.employeeRepository.getEmployeeInfo(
        dto.employeeId,
      );

      if (employeeData.cnt === 0) {
        return {
          status: 301,
          message: '존재하지 않는 사원입니다.',
        };
      }

      const employeeInfo: EmployeeInfo = {
        companyCode: employeeData.companyCode,
        companyName: employeeData.companyName,
        employeeNumber: employeeData.employeeNumber,
        departmentCode: employeeData.departmentCode,
        departmentName: employeeData.departmentName,
        count: parseInt(employeeData.cnt),
      };

      return {
        status: 200,
        message: 'success',
        data: employeeInfo,
      };
    } catch (error) {
      return {
        status: 500,
        message: `Internal server error: ${error.message}`,
      };
    }
  }
}
