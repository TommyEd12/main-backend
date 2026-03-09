import { IsNotEmpty } from 'class-validator';

export class GoodOffer {
  id?: number;
  @IsNotEmpty()
  offer: string;
  name: string;
  brandId: number | null;
  description: string | null;
  price: number;
  images: string[] | null;
  oldPrice?: number;
}
