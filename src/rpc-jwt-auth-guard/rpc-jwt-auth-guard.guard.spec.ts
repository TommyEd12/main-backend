import { RpcJwtAuthGuard } from './rpc-jwt-auth.guard';

describe('RpcJwtAuthGuardGuard', () => {
  it('should be defined', () => {
    expect(new RpcJwtAuthGuard()).toBeDefined();
  });
});
