import { Injectable } from '@nestjs/common';
import { AbstractSituationHandler } from '.././abstract-situation-handler';

@Injectable()
export class CheckTimeHandlerService extends AbstractSituationHandler {
  public handle(data: any): boolean {
    console.log(new Date());

    const isWrongTime = false;
    if (isWrongTime) {
      return false;
    }
    return super.handle(data);
  }
}
