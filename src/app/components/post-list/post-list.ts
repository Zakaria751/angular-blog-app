import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Post } from '../../models/post.interface';

const LONG_POST_THRESHOLD = 150;

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList {
  @Input() posts: Post[] = [];
  @Input() loading = false;
  @Input() selectedPostId: number | null = null;

  @Output() selectPost = new EventEmitter<Post>();
  @Output() deletePost = new EventEmitter<number>();

  isLongPost(post: Post): boolean {
    return post.body.length > LONG_POST_THRESHOLD;
  }

  shortBody(post: Post): string {
    return post.body.length > 80 ? post.body.slice(0, 80) + '...' : post.body;
  }

  onSelect(post: Post): void {
    this.selectPost.emit(post);
  }

  onDelete(event: Event, id: number): void {
    event.stopPropagation();
    this.deletePost.emit(id);
  }
}
