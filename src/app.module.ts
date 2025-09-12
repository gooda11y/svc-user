import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EmployeeController } from './employee.controller';
import { EmployeeRepository } from './employee.repository';
import { EmployeeService } from './employee.service';
import { DbModule } from './db/db.module';
import { TcpClientModule } from './tcp-clients/file/file-tcp.module';
import { TcpClientService } from './tcp-clients/file/file-tcp.service';
import { NotificationTcpModule } from './tcp-clients/notification/notification-tcp.module';
import { NotificationTcpService } from './tcp-clients/notification/notification-tcp.service';

@Module({
  imports: [
    ConfigModule.forRoot(),
    DbModule,
    TcpClientModule,
    NotificationTcpModule,
  ],
  controllers: [EmployeeController],
  providers: [
    EmployeeService,
    EmployeeRepository,
    TcpClientService,
    NotificationTcpService,
  ],
})
export class AppModule {}
