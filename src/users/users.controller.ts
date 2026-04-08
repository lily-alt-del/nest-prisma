import { 
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from '../tasks/dto/create.user.dto';
import { UpdateUserDto } from '../tasks/dto/update.user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    // Procurar um usuário específico por id
    @Get(':id')
    findOneUser(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findOne(id);
    }

    // Criar um novo usuário
    @Post()
    createUser(@Body() createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto);
    }

    // Atualizar um usuário existente
    @Put(':id')
    updateUser(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
        return this.usersService.update(id, updateUserDto);
    }

    // Remover um usuário por id
    @Delete(':id')
    deleteUser(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.delete(id);
    }
}
