import { Module } from "@nestjs/common";
import { dashboardController } from "./controllers/dashboard";
import { JwtModule } from "@nestjs/jwt";

@Module({
    controllers: [dashboardController]
})
export class AppModule{}