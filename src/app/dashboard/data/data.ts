import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';
import { RegistrationDto } from '../../shared/Interfaces/Registration';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  selector: 'app-data',
  imports: [DatePipe, MatProgressSpinnerModule],
  templateUrl: './data.html',
  styleUrl: './data.scss',
})
export class Data {
  public store = inject(Store);
  public backend = inject(Backend);
  public pageSize = 5;
  public currentPage = 1;

  ngOnInit() {}

  deleteRegistration(registration: RegistrationDto) {
      registration.loading = true;
      this.backend.deleteRegistration(registration.id);
  }

  get totalPages(): number {
    return Math.ceil(this.store.registrations.length / this.pageSize);
  }

  get paginatedRegistrations(): RegistrationDto[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.store.registrations.slice(startIndex, startIndex + this.pageSize);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  nextPage() {
    this.goToPage(this.currentPage + 1);
  }

  previousPage() {
    this.goToPage(this.currentPage - 1);
  }
}