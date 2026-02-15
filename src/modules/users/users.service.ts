import { ConflictException, Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Roles } from 'src/common/enums/roles.enum';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repo: Repository<User>,
  ) { }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: string) {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByLogin(login: string) {
    return this.repo.findOne({ where: { login } });
  }

  async userCreate(data: CreateUserDto, creatorRole?: Roles) {
    const existing = await this.repo.findOne({ where: { login: data.login } });
    if (existing) {
      throw new ConflictException('Login already exists');
    }

    if (creatorRole === Roles.ADMIN && (data.role === Roles.ADMIN || data.role === Roles.SUPERADMIN)) {
      throw new ForbiddenException('Admin cannot create Admin or Superadmin');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = this.repo.create({ ...data, password: hashedPassword });
    return this.repo.save(user);
  }

  async userUpdate(id: string, data: UpdateUserDto, creatorRole?: Roles) {
    if (data.login) {
      const existing = await this.repo.findOne({ where: { login: data.login } });
      if (existing && existing.id !== id) {
        throw new ConflictException('Login already exists');
      }
    }

    if (data.role && creatorRole === Roles.ADMIN && (data.role === Roles.ADMIN || data.role === Roles.SUPERADMIN)) {
      throw new ForbiddenException('Admin cannot assign Admin or Superadmin role');
    }

    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    const user = await this.repo.preload({ id, ...data });
    if (!user) throw new NotFoundException('User not found');
    return this.repo.save(user);
  }

  userDelete(id: string) {
    return this.repo.delete(id);
  }
}
