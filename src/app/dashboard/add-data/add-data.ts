import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule} from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { SuccessDialogComponent } from '../../dialog/success-dialog.component';

@Component({
  selector: 'app-add-data',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatButtonModule, CommonModule, MatCheckboxModule, MatDialogModule],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  public store = inject(Store);
  public backend = inject(Backend);
  private fb = inject(FormBuilder);
  public signupForm: any;

  ngOnInit() {
    this.backend.getCourses();
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      birthdate: ['', Validators.required],
      courseId: ['', Validators.required],
      newsletter: [false],
    });

    console.log('Courses: ', this.store.courses);
  }

  onSubmit() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    if (this.signupForm.valid) {
      this.backend.addRegistration(this.signupForm.value);
      this.dialog.open(SuccessDialogComponent, {
        width: '300px',
      });
      this.signupForm.reset({
        name: '',
        email: '',
        birthdate: '',
        courseId: '',
        newsletter: false,
      });
      this.signupForm.markAsUntouched();
      this.signupForm.markAsPristine();
    }
  }

  constructor(private dialog: MatDialog) {}
}

