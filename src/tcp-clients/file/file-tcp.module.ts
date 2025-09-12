import { Module } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

@Module({
  providers: [
    {
      provide: 'FILE_SERVICE',
      useFactory: () => {
        return ClientProxyFactory.create({
          transport: Transport.TCP,
          options: {
            host: process.env.FILE_SERVICE_HOST || 'localhost',
            port: parseInt(process.env.FILE_SERVICE_PORT || '8877'),
          },
        });
      },
    },
  ],
  exports: ['FILE_SERVICE'],
})
export class TcpClientModule {}
