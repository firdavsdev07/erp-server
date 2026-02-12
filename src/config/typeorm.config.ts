import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Group } from 'src/modules/groups/entities/group.entity';
import { User } from 'src/modules/users/entities/user.entity';

export const typeormConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  url: 'postgres://postgres:1234@localhost:5432/erp',
  synchronize: true,
  entities: [User, Group],
};
