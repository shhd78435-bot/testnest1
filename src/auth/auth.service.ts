import { Injectable } from "@nestjs/common";
import { UserService } from "src/user/user.service";
import * as bcrypt from "bcrypt"
import { User } from "src/user/entities/user.entity";



@Injectable()
export class AuthService{
    constructor(
        private readonly userService:UserService,

    )
    {}
    async signup(dto:{name:string;email:string;password:string}){
        const email= await this.userService.findByEmail(dto.email)
        if(email){
            throw new Error("email already registered")
        }
        const hashed=await bcrypt.hash(dto.password,10)
        const user=await this.userService.create({
            name:dto.name,
            email:dto.email,
            password:hashed
        })
        return {msg:"sign successful",user}
    }
    async confirmEmail(token:string){
        const user=await this.userService.confirmEmail(token)
        return {msg:"email confirmed successfully",userId:user.id}
    }
    async login(dto:{email:string;password:string}){
        const user=await this.userService.findByEmail(dto.email)
        const match=await bcrypt.compare(dto.password,(user as User).password)
        if(!match){
            throw new Error("user not found")
        }
        return{msg:"login successful",userId:(user as User).id}
    }
    async forgetPassword(email:string,newPassword:string){
        const user=await this.userService.updatePassword(email,newPassword)
        return{msg:"password updated successfully",userId:(user).id}
    }


    




}
