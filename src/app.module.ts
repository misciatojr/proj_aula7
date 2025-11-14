/**
 * Para executar o projeto, insira a sua connection string do MongoDB Atlas.
 * 
 * Substitua apenas o valor dentro de MongooseModule.forRoot(...), conforme abaixo:
 *
 *   MongooseModule.forRoot('INSIRA_AQUI_O_SEU_LINK_DO_MONGODB')
 */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DescarteModule } from './descarte/descarte.module';
import { PontoModule } from './ponto/ponto.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forRoot('INSIRA_AQUI_O_SEU_LINK_DO_MONGODB'), DescarteModule, PontoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
