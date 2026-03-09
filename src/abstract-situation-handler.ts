import { SituationsHandler } from './situation-handler';

export class AbstractSituationHandler implements SituationsHandler {
  private nextHandler: SituationsHandler | null = null;

  public setNext(handler: SituationsHandler): SituationsHandler {
    this.nextHandler = handler;
    return handler;
  }

  public handle(data: any): boolean {
    if (this.nextHandler) {
      return this.nextHandler.handle(data);
    }
    return true;
  }
}
