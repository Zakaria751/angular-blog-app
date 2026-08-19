import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { BlogService } from './services/blog.service';
import { Post } from './models/post.interface';
import { User } from './models/user.interface';
import { Comment } from './models/comment.interface';

import { PostList } from './components/post-list/post-list';
import { PostDetails } from './components/post-details/post-details';
import { PostForm } from './components/post-form/post-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, PostList, PostDetails, PostForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private blogService = inject(BlogService);

  posts: Post[] = [];
  users: User[] = [];
  comments: Comment[] = [];

  loadingPosts = false;
  commentsLoading = false;

  selectedPost: Post | null = null;

  searchTerm = '';
  filterUserId: number | null = null;

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.loadingPosts = true;

    forkJoin({
      posts: this.blogService.getPosts(),
      users: this.blogService.getUsers(),
    }).subscribe({
      next: ({ posts, users }) => {
        this.posts = posts;
        this.users = users;
        this.loadingPosts = false;
      },
      error: (err) => {
        console.error('Failed to load posts/users:', err);
        this.loadingPosts = false;
      },
    });
  }

  get filteredPosts(): Post[] {
    return this.posts.filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(this.searchTerm.trim().toLowerCase());
      const matchesUser = this.filterUserId === null || post.userId === this.filterUserId;
      return matchesSearch && matchesUser;
    });
  }

  authorOf(post: Post): User | null {
    return this.users.find((u) => u.id === post.userId) ?? null;
  }

  onSelectPost(post: Post): void {
    this.selectedPost = post;
    this.loadComments(post.id);
  }

  onCloseDetails(): void {
    this.selectedPost = null;
    this.comments = [];
  }

  onDeletePost(id: number): void {
    this.posts = this.posts.filter((p) => p.id !== id);
    if (this.selectedPost?.id === id) {
      this.onCloseDetails();
    }
  }

  onPostAdded(post: Post): void {
    this.posts = [post, ...this.posts];
  }

  private loadComments(postId: number): void {
    this.commentsLoading = true;
    this.comments = [];

    this.blogService.getCommentsByPostId(postId).subscribe({
      next: (comments) => {
        this.comments = comments;
        this.commentsLoading = false;
      },
      error: (err) => {
        console.error('Failed to load comments:', err);
        this.commentsLoading = false;
      },
    });
  }
}
