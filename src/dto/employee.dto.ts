import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetEmployeeDto {
  // 스웨거 문서 자동 생성
  @ApiProperty({
    description: '직원 ID',
    example: '1',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  employeeId: string;
}
