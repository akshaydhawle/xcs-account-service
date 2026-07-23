import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get(['ht', 'ht/', 'health'])
  check() {
    return { status: 'ok' };
  }
}
