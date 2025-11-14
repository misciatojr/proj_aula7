import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Descarte de Resíduos - Objetivos de Desenvolvimento Sustentável (ODS)';
  }
}
