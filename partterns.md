# Проект интернет магазина с паттернами проектирования

Данный проект написан с использванием _typescript_ и фреимворка _nest js_

## Порождающие паттерны

1. В данном проекте был использован паттерн **синглтон**.

- https://refactoring.guru/design-patterns/singleton

-Паттерн используются для создания единстевенного инстанса приложения.

-Доступ к объекту класса обеспечивается через статический публичный метод.

src/main.ts

```ts
class App {
  private static instance: App;
  private app!: NestApplication;

  private constructor() {}

  public static async getInstance(): Promise<App> {
    if (!App.instance) {
      App.instance = new App();
      App.instance.app = await NestFactory.create(AppModule);
    }
    return App.instance;
  }
}
```

-Применение в коде
src/main.ts

```ts
async function bootstrap() {
  const app = await App.getInstance();
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(Number(process.env.PORT) || 3000);
}

bootstrap();
```

## Структурные паттерны

2. Также в данном проекте был использован паттерн **Адаптер**.

- https://refactoring.guru/design-patterns/adapter

- Адаптер это структурный паттерн, который позволяют взаимодейстовать объектам с несовместимыми интерфейсами
- В качестве примера таких объектов служат обычные товары (Good) и товары с предложениями (GoodOffer). Метод получения getInfo в случае с обычным товаром возваращает информацию о нем, а в случае товара с предложением, информацию о случайном предложении этого товара (например красный цвет, или 1ТБ памяти)
- Реализация getInfo осуществлена через адаптеры, имплементирующие интерфейс с данным методом

src/goods/dto/good-adapter.ts

```ts
import { Good } from './good';
import { GoodOffer } from './good-offer';

// Целевой интерфейс
export interface GoodInfoAdapter {
  getInfo(): Good;
}

// Адаптер для обычного товара
export class GoodAdapter implements GoodInfoAdapter {
  constructor(private readonly good: Good) {}

  getInfo() {
    return this.good;
  }
}

// Адаптер для товара с предложениями
export class GoodWithOffersAdapter implements GoodInfoAdapter {
  constructor(
    private readonly good: Good,
    private readonly offers: GoodOffer[],
  ) {}

  getInfo() {
    if (!this.offers || this.offers.length === 0) {
      return this.good;
    }

    const randomIndex = Math.floor(Math.random() * this.offers.length);
    const randomOffer = this.offers[randomIndex];

    return {
      ...this.good,
      name: `${this.good.name} ${randomOffer.offer}`,
    };
  }
}
```

- Использование в коде
  src/goods/goods.service.ts

```ts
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

    //Получаем информацию о товаре с предложением с помощью адаптера
    const adapter = new GoodWithOffersAdapter(good, offers);
    return this.getOneGood(adapter);
  }
```

## Поведенческие паттерны

3. Также в данном проекте был использован поведенческий паттерн **Цепочка обязанностей**.

- https://refactoring.guru/design-patterns/chain-of-responsibility
- Используется для передаче запроса по цепочке обработчиков
- Все обработчики наследуются от абстрактного разарботчика, поэтому цепочка легко расширяется

src/abstract-situtaion-handler.ts

```ts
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
//Интерфейс
export interface SituationsHandler {
  setNext(handler: SituationsHandler): SituationsHandler;
  handle(situationData: any): boolean;
}
```

- Рассмотрим реализованные обработчики
  src/handlers

```ts
import { Injectable } from '@nestjs/common';
import { AbstractSituationHandler } from '.././abstract-situation-handler';
import { Good } from 'src/goods/dto/good';

// Оработчик проверки названия товара 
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



import { Injectable } from '@nestjs/common';
import { AbstractSituationHandler } from '.././abstract-situation-handler';

// Обработчки для логирование (например даты)
@Injectable()
export class CheckTimeHandlerService extends AbstractSituationHandler {
  public handle(data: any): boolean {
    console.log(new Date());

    return super.handle(data);
  }
}

```
- Цепочка корректно отрабатывает при обработке запроса на добавление товара
- Для реализации использована инъекция зависимостей nest js

```ts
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
      //Установка следующего обработчика
      this.checkDataHandlerService.setNext(this.checkTimeHandlerService);
      
      //Вызов текущего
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
```