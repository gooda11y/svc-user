import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class NotificationTcpService implements OnModuleInit {
  constructor(
    @Inject('NOTIFICATION_SERVICE')
    private readonly notificationClient: ClientProxy,
  ) {}

  async onModuleInit() {
    try {
      await this.notificationClient.connect();

      console.log('✅ File 서비스 TCP 연결 성공');
    } catch (error) {
      console.error('❌ File 서비스 TCP 연결 실패:', error.message);
    }
  }

  async checkFileHealth() {
    try {
      const result = await firstValueFrom(
        this.notificationClient.send('notification.health_check', {}),
      );
      return result;
    } catch (error) {
      throw new Error(`File 헬스체크 실패: ${error.message}`);
    }
  }

  async getFile(fileId: string) {
    try {
      const result = await firstValueFrom(
        this.notificationClient.send('notification.find_one', {
          fileId,
        }),
      );

      return result;
    } catch (error) {
      throw new Error(`File 조회 실패: ${error.message}`);
    }
  }
}
