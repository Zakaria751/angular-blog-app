import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Post } from '../../models/post.interface';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './post-form.html',
  styleUrl: './post-form.css',
})
export class PostForm {
  @Output() postAdded = new EventEmitter<Post>();

  private fb = inject(FormBuilder);

  postForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    body: ['', [Validators.required, Validators.minLength(20)]],
  });

  get title() {
    return this.postForm.get('title');
  }

  get body() {
    return this.postForm.get('body');
  }

  onSubmit(): void {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }

    const newPost: Post = {
      id: Date.now(),
      userId: 1,
      title: this.postForm.value.title!.trim(),
      body: this.postForm.value.body!.trim(),
    };

    this.postAdded.emit(newPost);
    this.postForm.reset();
  }
}
