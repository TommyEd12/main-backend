import {
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  GoodInfoAdapter,
  GoodAdapter,
  GoodWithOffersAdapter,
} from './dto/good-adapter';
import { Good } from './dto/good';
import { GoodOffer } from './dto/good-offer';
import { DrizzleAsyncProvider } from 'src/drizzle-module/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as sc from '../database/schema';
import { goodsTable } from 'src/database/goods.entity';
import { goodsOffersTable } from 'src/database/goods-offers.entity';
import { eq } from 'drizzle-orm';
import { DrizzleError } from 'drizzle-orm';
import { CheckTimeHandlerService } from 'src/handlers/logging-handler';
import { CheckDataHandlerService } from 'src/handlers/check-data-hander';

@Injectable()
export class GoodsService {
  constructor(
    @Inject(DrizzleAsyncProvider)
    @Inject(CheckTimeHandlerService)
    @Inject(CheckDataHandlerService)
    private readonly db: NodePgDatabase<typeof sc>,
    private checkTimeHandlerService: CheckTimeHandlerService,
    private checkDataHandlerService: CheckDataHandlerService,
  ) {}

  public getOneGood(adapter: GoodInfoAdapter): Good {
    return adapter.getInfo();
  }
  public async insertOneGood(good: Good): Promise<number | undefined> {
    try {
      this.checkDataHandlerService.setNext(this.checkTimeHandlerService);

      if (!this.checkDataHandlerService.handle(good))
        throw new Error('too many symbols');
      const [response] = await this.db
        .insert(goodsTable)
        .values(good)
        .returning({ id: goodsTable.id });
      return response.id;
    } catch (e: unknown) {
      console.log(e);
      throw new HttpException('Invalid data', HttpStatus.BAD_REQUEST);
    }
  }
  public async insertGoodWithOffer(
    good: GoodOffer,
  ): Promise<number | undefined> {
    try {
      const [response] = await this.db
        .insert(goodsOffersTable)
        .values(good)
        .returning({ id: goodsOffersTable.id });
      return response.id;
    } catch (e: unknown) {
      console.log(e);
      throw new HttpException('Invalid data', HttpStatus.BAD_REQUEST);
    }
  }

  public async getGoodFromDb(id: number): Promise<any> {
    const [row] = await this.db
      .select()
      .from(goodsTable)
      .where(eq(goodsTable.id, id));

    if (!row) {
      throw new NotFoundException('Good not found');
    }

    const good = Object.assign(new Good(), {
      id: String(row.id),
      name: row.name,
      brandId: String(row.brandId ?? ''),
      description: row.description ?? '',
      price: row.price ?? 0,
      oldPrice: row.oldPrice ?? 0,
      images: row.images ?? [],
    });

    const adapter = new GoodAdapter(good);
    return this.getOneGood(adapter);
  }

  public async getGoodWithRandomOfferFromDb(id: number): Promise<Good> {
    const [row] = await this.db
      .select()
      .from(goodsTable)
      .where(eq(goodsTable.id, id));

    if (!row) {
      throw new NotFoundException('Good not found');
    }

    const offersRows = await this.db
      .select()
      .from(goodsOffersTable)
      .where(eq(goodsOffersTable.brandId, row.brandId ?? 0));

    const good = Object.assign(new Good(), {
      id: String(row.id),
      name: row.name,
      brandId: String(row.brandId ?? ''),
      description: row.description ?? '',
      price: row.price ?? 0,
      oldPrice: row.oldPrice ?? 0,
      images: row.images ?? [],
    });

    const offers: GoodOffer[] = offersRows.map((o) =>
      Object.assign(new GoodOffer(), {
        id: o.id,
        offer: o.offer,
        name: o.name,
        brandId: o.brandId,
        description: o.description,
        price: o.price ?? 0,
        images: o.images ?? [],
        oldPrice: o.oldPrice ?? 0,
      }),
    );

    const adapter = new GoodWithOffersAdapter(good, offers);
    return this.getOneGood(adapter);
  }
}
