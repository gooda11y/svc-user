import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class TcpClientService implements OnModuleInit {
  constructor(
    @Inject('FILE_SERVICE') private readonly fileClient: ClientProxy,
  ) {}

  async onModuleInit() {
    try {
      await this.fileClient.connect();

      console.log('✅ File 서비스 TCP 연결 성공');
    } catch (error) {
      console.error('❌ File 서비스 TCP 연결 실패:', error.message);
    }
  }

  async checkFileHealth() {
    try {
      const result = await firstValueFrom(
        this.fileClient.send('file.health_check', {}),
      );
      return result;
    } catch (error) {
      throw new Error(`File 헬스체크 실패: ${error.message}`);
    }
  }

  async getFile(fileNo: string) {
    try {
      const result = await firstValueFrom(
        this.fileClient.send('file.find_one', {
          file_no: fileNo,
        }),
      );

      return result;
    } catch (error) {
      throw new Error(`File 조회 실패: ${error.message}`);
    }
  }
}
