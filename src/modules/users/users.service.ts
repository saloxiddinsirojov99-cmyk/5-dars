import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateUserDto } from "./dto/user.create.dto";


@Injectable()
export class UserService{
    private users = [
    { id: 1, name: 'Ali', age: 20 },
    { id: 2, name: 'Vali', age: 22 },
  ];
    private idCounter = 1;
    getSingleUser(id: number){
    const user = this.users.find(user => user.id === id);

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }
    getAllUsers(){
        return this.users
    }
    createUser(createUserDto: CreateUserDto){
        const newUser = {
      id: this.idCounter++, 
      ...createUserDto,
    };
     this.users.push(newUser);
     return newUser
    }
    updateUser(id: number, updateUserDto: any) {

    const user = this.users.find(user => user.id === id);

    if (!user) {
      return {
        statusCode: 404,
        message: `User with id ${id} not found`
      };
    }

    Object.assign(user, updateUserDto);

    return user;
  }

}