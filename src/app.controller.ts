import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('sum')
  async getSum() {
    const numbersToSum = [1, 2, 3, 4, 5];
    return this.appService.calculateSum(numbersToSum);
  }
}
