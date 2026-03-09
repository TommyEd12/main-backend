import { Injectable } from '@nestjs/common';
import { AbstractSituationHandler } from '.././abstract-situation-handler';
import { Good } from 'src/goods/dto/good';

@Injectable()
export class CheckDataHandlerService extends AbstractSituationHandler {
  public handle(data: Good): boolean {
    const isTooLong = data.name.length > 100;
    if (isTooLong) {
      return false;
    }
    return super.handle(data);
  }
}
