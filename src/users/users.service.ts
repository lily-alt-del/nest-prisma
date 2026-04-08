import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from '../tasks/dto/create.user.dto';
import { UpdateUserDto } from '../tasks/dto/update.user.dto';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  // Procurar um usuário específico por id
  async findOne(id: number) {
    try {
      const user = await this.databaseService.user.findUnique({
        where: { id },
        select: {
          id: true,
          email: true,
          name: true,
          tasks: true,
        },
      });

      if (user) return user;

      throw new HttpException('Usuário não encontrado', HttpStatus.BAD_REQUEST);
    } catch (error) {
      throw new HttpException(
        'Erro ao buscar usuário',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Criar um novo usuário
  async create(createUserDto: CreateUserDto) {
    try {
      const newUser = await this.databaseService.user.create({
        data: {
          name: createUserDto.name,
          email: createUserDto.email,
          passwordHash: createUserDto.password,
        },
        select: {
          id: true,
          email: true,
          name: true,
        },
      });
      return newUser;
    } catch (error) {
      throw new HttpException(
        'Erro ao criar usuário',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Atualizar um usuário existente
  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const findUser = await this.databaseService.user.findUnique({
        where: { id },
      });

      if (!findUser) {
        throw new HttpException(
          'Usuário não encontrado',
          HttpStatus.BAD_REQUEST,
        );
      }

      const updatedUser = await this.databaseService.user.update({
        where: { id },
        data: {
          name: updateUserDto.name ? updateUserDto.name : findUser.name,
          passwordHash: updateUserDto.password
            ? updateUserDto.password
            : findUser.passwordHash,
        },
        select: {
          id: true,
          email: true,
          name: true,
        },
      });

      return updatedUser;
    } catch (error) {
      throw new HttpException(
        'Erro ao atualizar usuário',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Remover um usuário por id
  async delete(id: number) {
    try {
        const findUser = await this.databaseService.user.findUnique({
            where: { id },
        });

        if (!findUser) {
            throw new HttpException('Usuário não encontrado', HttpStatus.BAD_REQUEST);
        }

        await this.databaseService.user.delete({
            where: { id },
        });

        return { message: 'Usuário deletado com sucesso' };
    } catch (error) {
        throw new HttpException('Erro ao deletar usuário', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
