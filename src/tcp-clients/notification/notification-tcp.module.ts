import { Module } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

@Module({
  providers: [
    {
      provide: 'NOTIFICATION_SERVICE',
      useFactory: () => {
        return ClientProxyFactory.create({
          transport: Transport.TCP,
          options: {
            host: process.env.NOTIFICATION_SERVICE_HOST || 'localhost',
            port: parseInt(process.env.NOTIFICATION_SERVICE_PORT || '8879'),
          },
        });
      },
    },
  ],
  exports: ['NOTIFICATION_SERVICE'],
})
export class NotificationTcpModule {}
