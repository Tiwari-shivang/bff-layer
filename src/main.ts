import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function server() {
    const app = await NestFactory.create(AppModule, {
        cors: {
            origin: 'http://localhost:3000',
            methods: 'GET,POST,PUT,DELETE',
            credentials: true
        }
    });
    await app.listen(8081);
}
server()