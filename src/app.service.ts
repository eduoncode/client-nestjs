import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AppService {
  constructor(@Inject('MATH_SERVICE') private readonly client: ClientProxy) {}

  async calculateSum(payload: number[]) {
    console.log(`[Client] Sending data to microservice: ${JSON.stringify(payload)}`);
    const pattern = { cmd: 'sum' };
    const result = await firstValueFrom(
      this.client.send<number>(pattern, payload),
    );
    return result;
  }

  publishUserCreatedEvent() {
    const userPayload = {userId: 1, email: 'test@example.com'}
    this.client.emit('user_created', userPayload)
    console.log('User created event published');
  }
}
