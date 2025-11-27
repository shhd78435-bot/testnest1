import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { UserModule } from './user/user.module';
import { NestGSUserService } from './nest-g-s-user/nest-g-s-user.service';
import { ProductModule } from './product/product.module';
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [AuthModule, UserModule, ProductModule, ConfigModule.forRoot({
    envFilePath:"./src/config/.env"
  })],
  controllers: [AppController],
  providers: [AppService, NestGSUserService],
})
export class AppModule {}
