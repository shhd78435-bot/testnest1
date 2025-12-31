import { Controller,Get,Patch,Delete,Post,Param,Body } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
    constructor(private readonly userService:UserService){}


@Post()
  create(@Body() createProductDto: CreateUserDto) {
    return this.userService.create(createProductDto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }
  @Get("by-email")
  findByEmail(@Param("email") email:string){
    return this.userService.findByEmail(email)
  }

  @Patch('password')
  update(@Body() body:{email:string;newPassword:string}) {
    return this.userService.updatePassword(body.email,body.newPassword);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}