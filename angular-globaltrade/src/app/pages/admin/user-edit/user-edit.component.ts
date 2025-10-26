import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService, User } from '../../../services/user.service';
import { CommonModule } from '@angular/common';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent implements OnInit {
  userForm: FormGroup;
  userService = inject(UserService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);

  userId = signal<number | undefined>(undefined);
  loading = signal<boolean>(true);
  submitting = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      role: ['client', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        this.userId.set(id);
        return this.userService.getUser(id);
      })
    ).subscribe({
      next: (user) => {
        if (user) {
          this.userForm.patchValue(user);
          this.loading.set(false);
        }
      },
      error: (err) => {
        this.error.set('Failed to load user');
        this.loading.set(false);
        console.error('Error loading user:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.userForm.valid && this.userId()) {
      this.submitting.set(true);
      this.error.set(null);

      this.userService.updateUser(this.userId()!, this.userForm.value).subscribe({
        next: () => {
          this.submitting.set(false);
          this.router.navigate(['/admin/users']);
        },
        error: (err) => {
          this.error.set('Failed to update user');
          this.submitting.set(false);
          console.error('Error updating user:', err);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/admin/users']);
  }
}