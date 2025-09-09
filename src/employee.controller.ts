import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { EmployeeService } from './employee.service';
import { GetEmployeeResponse } from './interfaces/employee.interface';

@ApiTags('employee') // Swagger 태그
@Controller('api/employee') // API 기본 경로: `/api/employee`
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  @Get(':employeeId') // [GET] /api/employee/:employeeId
  @ApiOperation({ summary: '사원 정보 조회' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: '사원 정보 조회 성공',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '존재하지 않는 사원',
  })
  async getEmployeeInfo(
    @Param('employeeId') employeeId: string,
  ): Promise<GetEmployeeResponse> {
    return this.employeeService.getEmployeeInfo({ employeeId });
  }
}
