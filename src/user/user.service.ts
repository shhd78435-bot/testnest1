import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm"
import {User} from "./entities/user.entity";
import *as bcrypt from "bcrypt"
export interface IUser{
    id:string;
    name:string;
    email:string;
    password:string;
    isEmailConfirmed?:boolean;
    createdAt?:Date;
    updatedAt?:Date;

}
@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo:Repository<User>
    ){}
    async create(createUserDto: CreateUserDto) {
        const user=this.userRepo.create(createUserDto)
        return await this.userRepo.save(user)
        
      }
    
    async findAll():Promise<User[]> {
        return await this.userRepo.find()
      }
    
    async findOne(id:string):Promise<User> {
        const user= await this.userRepo.findOneBy({id})
        if(!user){
            throw new Error("user not found")
        }
        return user
        
      }
    async findByEmail(email:string):Promise<User>{
        const user= await this.userRepo.findOneBy({email})
        if(!user){
            throw new Error("user not found")
        }
        return user
      }
    async confirmEmail(token: string): Promise<User> {
  const user = await this.userRepo.findOneBy({ emailConfirmToken: token });

  if (!user) {
    throw new Error("invalid token")
  }
  user.isEmailConfirmed = true;
  return await this.userRepo.save(user)
}

    

    
    async  updatePassword(email:string,newPassword:string):Promise<IUser> {
        const user=await this.userRepo.findOneBy({email})
        if(!user){
            throw new Error("user not found")
        }
        const hashed=await bcrypt.hash(newPassword,10)
        user.password=hashed
        return await this.userRepo.save(user)
      }
    
    async  remove(id: number) {
        return `This action removes a #${id} user`;
      }
}
