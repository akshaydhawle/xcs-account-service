import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = Number(process.env.PORT ?? process.env.APP_PORT ?? 8000);
  await app.listen(port);

  console.log(
    `account-service listening on ${port} (${process.env.NODE_ENV ?? 'development'})`,
  );
}
void bootstrap();
