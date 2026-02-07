import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from 'src/modules/users/entities/user.entity';

export const typeormConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  url: 'postgres://postgres:1234@localhost:5432/nestdb',
  synchronize: true,
  entities: [User],
};
