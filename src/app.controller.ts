import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return {
      name: 'NestJS',
      version: '1.0.0',
    };
  }
}
