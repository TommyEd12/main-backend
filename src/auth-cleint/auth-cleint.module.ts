import { Module } from '@nestjs/common';
import { AuthClientService } from './auth-client.service';

@Module({
  imports: [AuthCleintModule],
  controllers: [AuthClientService],
  providers: [AuthClientService],
  exports: [AuthClientService],
})
export class AuthCleintModule {}
