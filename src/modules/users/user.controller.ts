import { Body, Controller, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Put,} from "@nestjs/common";
import { UserService } from "./users.service";
import { CreateUserDto } from "./dto/user.create.dto";


@Controller("users")
export class UsersController{
    constructor(private readonly userService:UserService){}
    @Get(":userId")
    @HttpCode(200)
    getSingleUser(
    @Param("userId", ParseIntPipe) userId: number
    ){
        return this.userService.getSingleUser(userId);
    }
    @Get('all')
    getAllUsers(){
        return this.userService.getAllUsers()
    }
    @Post()
    createUser(@Body() payload:CreateUserDto){
        return this.userService.createUser(payload)
    }
    @Patch(':id')
    updateUser(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateUserDto: any
    ) {
    return this.userService.updateUser(id, updateUserDto);
    }
}