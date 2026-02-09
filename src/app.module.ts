import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { PostModule } from './modules/posts/posts.module';

@Module({
  imports: [UsersModule,PostModule]
})
export class AppModule {}
