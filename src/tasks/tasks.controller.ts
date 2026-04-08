import {
	Controller,
	Get,
	Post,
	Param,
	Query,
	Body,
	Put,
	Delete,
	ParseIntPipe,
	UseInterceptors
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { UpdateTaskDto } from './dto/update.task.dto';
import { CreateTaskDto } from './dto/create.task.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { LoggerInterceptor } from '../common/interceptors/logger.interceptor';
import { BodyCreateTaskInterceptor } from 'src/common/interceptors/body-create-task.interceptor';
import { AddHeaderInterceptor } from 'src/common/interceptors/add-header.interceptor';

@Controller('tasks')
export class TasksController {
	constructor(private readonly taskService: TasksService) {}

	// Procurar todas as tasks
	@Get()
	@UseInterceptors(LoggerInterceptor)
	@UseInterceptors(AddHeaderInterceptor)
	findAllTasks(@Query() paginationDto: PaginationDto) {
		return this.taskService.findAll(paginationDto)
	}

	// Procurar uma task específica por id
	@Get(":id")
	findOneTask(@Param('id', ParseIntPipe) id: number) {
		return this.taskService.findOne(id)
	}

	// Criar uma nova task
	@Post()
	@UseInterceptors(BodyCreateTaskInterceptor)
	createTask(@Body() createTaskDto: CreateTaskDto) {
		return this.taskService.create(createTaskDto)
	}

	// Atualizar uma task existente
	@Put(":id")
	updateTask(@Param("id", ParseIntPipe) id: number, @Body() updateTaskDto: UpdateTaskDto) {
		return this.taskService.update(id, updateTaskDto)
	}

	// Remover uma task por id
	@Delete(":id")
	deleteTask(@Param("id", ParseIntPipe) id: number) {
		return this.taskService.delete(id)
	}
}