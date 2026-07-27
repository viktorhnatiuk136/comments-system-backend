import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { GetCommentsDto } from './dto/get-comments.dto';
import { Comment } from '@prisma/client';

type CommentWithReplies = Comment & {
  replies: CommentWithReplies[];
};

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  create(createCommentDto: CreateCommentDto) {
    return this.prisma.comment.create({
      data: createCommentDto,
    });
  }

  private buildTree(
    comments: Comment[],
    parentId: number | null = null,
  ): CommentWithReplies[] {
    return comments
      .filter((comment) => comment.parentId === parentId)
      .map((comment) => ({
        ...comment,
        replies: this.buildTree(comments, comment.id),
      }));
  }

  async findAll(query: GetCommentsDto) {
    const { page, limit, sortBy, order } = query;

    const allComments = await this.prisma.comment.findMany({
      orderBy: {
        [sortBy]: order,
      },
    });

    const tree = this.buildTree(allComments);

    const total = tree.length;

    const paginatedComments = tree.slice((page - 1) * limit, page * limit);

    return {
      data: paginatedComments,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  }
}
