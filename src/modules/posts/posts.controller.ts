import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
  ParseIntPipe
} from "@nestjs/common";

import { PostService } from "./posts.service";
import { CreatePostDto } from "./dto/post.create.dto";

@Controller("posts")
export class PostController {

  constructor(private readonly postService: PostService) {}

  @Get()
  getAllPosts() {
    return this.postService.getAllUsers();
  }

  @Get(":id")
  getSinglePost(
    @Param("id", ParseIntPipe) id: number
  ) {
    return this.postService.getSinglePost(id);
  }

  @Post()
  createPost(
    @Body() createPostDto: CreatePostDto
  ) {
    return this.postService.createUser(createPostDto);
  }

  @Put(":id")
  updatePost(
    @Param("id", ParseIntPipe) id: number,
    @Body() updatePostDto: any
  ) {
    return this.postService.updateUser(id, updatePostDto);
  }

}