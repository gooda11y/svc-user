import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { EmployeeService } from './employee.service';
import { TcpClientService } from './tcp-clients/file/file-tcp.service';
import { GetEmployeeResponse } from './interfaces/employee.interface';

@ApiTags('employee') // Swagger 태그
@Controller('v1/employee') // API 기본 경로: `/api/employee`
export class EmployeeController {
  constructor(
    private readonly employeeService: EmployeeService,
    private readonly tcpClient: TcpClientService,
  ) {}

  @Get(':employee_id') // [GET] /api/employee/:employee_id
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
    @Param('employee_id') employeeId: string,
  ): Promise<GetEmployeeResponse> {
    return this.employeeService.getEmployeeInfo({ employeeId });
  }

  @Get('health/file') // [GET] /api/employee/health/file
  @ApiOperation({ summary: 'File 서비스 헬스체크 (TCP)' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'File 서비스 상태 확인',
  })
  async checkFileHealth() {
    try {
      const health = await this.tcpClient.checkFileHealth();
      return {
        status: 'success',
        message: 'File 서비스 TCP 연결 성공',
        data: health,
      };
    } catch (error) {
      return {
        status: 'error',
        message: 'File 서비스 TCP 연결 실패',
        error: error.message,
      };
    }
  }

  @Get('file/:file_no') // [GET] /api/employee/file/:file_no
  @ApiOperation({ summary: 'File 조회' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'File 조회 성공',
  })
  async getFile(@Param('file_no') fileId: string) {
    return this.tcpClient.getFile(fileId);
  }
}
