import { IsNotEmpty } from 'class-validator';

type statusEnum = 'pending' | 'cancelled' | 'delivered';

export class InsertOrderDto {
  @IsNotEmpty()
  status: statusEnum;
  @IsNotEmpty()
  userId: number;
}
