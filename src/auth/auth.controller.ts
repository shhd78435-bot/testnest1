import { Body, Controller, Get,Headers,Param,Post,Query,Req} from "@nestjs/common";
import { AuthService } from "./auth.service";
import type { Request } from "express";

@Controller("auth")
export class AuthController{
    constructor(private readonly authService:AuthService){}

    @Post("signup")
    signup(@Body() dto:any){
        return this.authService.signup(dto)
    }
    @Post("login")
    login(@Body() dto:any){
        return this.authService.login(dto)
    }
    @Get("confirm-email")
    confirmEmail(@Query('token') token:string){
        return this.authService.confirmEmail(token)
    }
    @Post("forget-password")
    forgetPassword(@Body("email") email:string,@Body("newPassword") newPassword:string){
    return this.authService.forgetPassword(email,newPassword)
    }
   
}