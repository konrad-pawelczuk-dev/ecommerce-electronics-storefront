import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-footer',
  imports: [MatIconModule, MatFormField, MatLabel, MatError, MatInputModule, FormField, MatSnackBarModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private snackBar = inject(MatSnackBar);

  protected emailField = form(signal(''), (p) => {
    required(p);
    email(p, { message: 'Not a valid email' });
  });

  protected onSubmit(event: Event): void {
  event.preventDefault();

  this.snackBar.open(
    'Thanks for your interest!',
    'Close',
    {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'bottom'
    }
  );
}
}
