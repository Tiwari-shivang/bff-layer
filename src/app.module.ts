import { Module } from "@nestjs/common";
import { dashboardController } from "./controllers/dashboard";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./services/AuthService";
import { GuardService } from "./services/GuardService";
import { beClient } from "./config/beLayer";
import { fileController } from "./controllers/fileController";
import { AgentController } from "./controllers/agentController";
import { AuthController } from "./controllers/authController";

@Module({
    imports: [
        JwtModule.register({
            secret: 'my_secret_key_long_enough_usable'
        })
    ],
    providers: [AuthService, GuardService, beClient],
    controllers: [dashboardController, fileController, AgentController, AuthController]
})
export class AppModule{}