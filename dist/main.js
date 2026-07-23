"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const port = Number(process.env.PORT ?? process.env.APP_PORT ?? 8000);
    await app.listen(port);
    console.log(`account-service listening on ${port} (${process.env.NODE_ENV ?? 'development'})`);
}
void bootstrap();
//# sourceMappingURL=main.js.map