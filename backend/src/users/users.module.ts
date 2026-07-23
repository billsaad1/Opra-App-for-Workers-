import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { ProviderProfile } from './entities/provider-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, ProviderProfile])],
  exports: [TypeOrmModule],
})
export class UsersModule {}
