import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Post } from '../../models/post.interface';
import { User } from '../../models/user.interface';
import { Comment } from '../../models/comment.interface';

@Component({
  selector: 'app-post-details',
  standalone: true,
  imports: [],
  templateUrl: './post-details.html',
  styleUrl: './post-details.css',
})
export class PostDetails {
  @Input() post: Post | null = null;
  @Input() author: User | null = null;
  @Input() comments: Comment[] = [];
  @Input() commentsLoading = false;

  @Output() close = new EventEmitter<void>();

  onClose(): void {
    this.close.emit();
  }
}
