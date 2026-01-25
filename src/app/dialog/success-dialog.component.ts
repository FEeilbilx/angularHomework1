import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-success-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <mat-dialog-content>
      <p>Angemeldet</p>
    </mat-dialog-content>

    <mat-dialog-actions>
      <button mat-button color="primary" (click)="close()">OK</button>
    </mat-dialog-actions>
  `,
})
export class SuccessDialogComponent {
  constructor(private dialogRef: MatDialogRef<SuccessDialogComponent>) {}

  close() {
    this.dialogRef.close();
  }
}