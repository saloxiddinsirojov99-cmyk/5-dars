import { Injectable, NotFoundException } from "@nestjs/common";
import { CreatePostDto } from "./dto/post.create.dto";


@Injectable()
export class PostService{
    private posts = [
    {id:1,
    title: "Full example",
    content: "Complete post example",
    user_id: 2,
    createdAt: "2026-02-09T08:00:00.000Z",
    updatedAt: "2026-02-09T08:05:00.000Z"},
    { id:2,
    title: "Full example",
    content: "Complete post example",
    user_id: 2,
    createdAt: "2026-02-09T08:00:00.000Z",
    updatedAt: "2026-02-09T08:05:00.000Z" },
  ];
    private idCounter = 1;
    getSinglePost(id: number){
    const post = this.posts.find(post => post.id === id);

    if (!post) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }

    return post;
  }
    getAllUsers(){
        return this.posts
    }
    createUser(createPostDto: CreatePostDto) {

    const newPost = {
        id: this.idCounter++,
        ...createPostDto,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    this.posts.push(newPost);

    return newPost;
    }
    updateUser(id: number, updatePostDto: any) {

    const post = this.posts.find(post => post.id === id);

    if (!post) {
        return {
        statusCode: 404,
        message: `Post with id ${id} not found`
        };
    }

    Object.assign(post, updatePostDto);

    return post;
    }

}