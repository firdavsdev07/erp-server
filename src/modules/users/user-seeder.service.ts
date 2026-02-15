import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from './users.service';
import { Roles } from 'src/common/enums/roles.enum';
import { Gender } from 'src/common/enums/gender.enum';

@Injectable()
export class UserSeederService implements OnApplicationBootstrap {
    private readonly logger = new Logger(UserSeederService.name);

    constructor(
        private readonly usersService: UsersService,
        private readonly configService: ConfigService,
    ) { }

    async onApplicationBootstrap() {
        await this.seedSuperadmin();
    }

    private async seedSuperadmin() {
        const login = this.configService.get<string>('SUPERADMIN_LOGIN');
        const password = this.configService.get<string>('SUPERADMIN_PASSWORD');

        if (!login || !password) {
            this.logger.warn('SUPERADMIN_LOGIN or SUPERADMIN_PASSWORD not set in environment');
            return;
        }

        const existingSuperadmin = await this.usersService.findByLogin(login);
        if (!existingSuperadmin) {
            this.logger.log('Seeding superadmin...');
            await this.usersService.userCreate({
                login,
                password,
                role: Roles.SUPERADMIN,
                firstName: 'Super',
                lastName: 'Admin',
                birthDate: new Date('2000-01-01'),
                gender: Gender.MALE,
            });
            this.logger.log('Superadmin seeded successfully.');
        } else {
            this.logger.log('Superadmin already exists.');
        }
    }
}
