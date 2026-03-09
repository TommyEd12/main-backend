import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthClientService } from '../auth-cleint/auth-client.service';

@Injectable()
export class RpcJwtAuthGuard implements CanActivate {
  constructor(private readonly authClient: AuthClientService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    console.log(request.headers['authorization']);

    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      throw new UnauthorizedException('No token provided');
    }

    const token = authHeader.replace('Bearer ', '');

    if (!token) {
      throw new UnauthorizedException('Invalid token format');
    }

    const result = await this.authClient.verifyToken(token);

    if (!result?.valid) {
      throw new UnauthorizedException('Invalid token');
    }
    request.user = result.payload;

    return true;
  }
}
