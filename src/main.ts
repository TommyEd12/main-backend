import { NestApplication, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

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
  async listen(port: number) {
    await this.app.listen(port);
  }
  public useGlobalPipes(validationPipe: ValidationPipe) {
    this.app.useGlobalPipes(validationPipe);
  }
}
async function bootstrap() {
  const app = await App.getInstance();
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(Number(process.env.PORT) || 3000);
}

bootstrap();
