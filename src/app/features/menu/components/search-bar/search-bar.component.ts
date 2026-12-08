import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'kh-search-bar',
  standalone: true,
  imports: [InputTextModule],
  template: `
    <form class="dish-search" role="search" (submit)="submit($event)">
      <label class="visually-hidden" [for]="fieldId">Search menu</label>
      <i class="pi pi-search" aria-hidden="true"></i>
      <input
        #input
        pInputText
        [id]="fieldId"
        type="search"
        enterkeyhint="search"
        [value]="value"
        (input)="update(input.value)"
        placeholder="Search for a dish">
      <button type="submit" class="search-button" aria-label="Search menu">
        <i class="pi pi-arrow-right" aria-hidden="true"></i>
      </button>
    </form>
  `
})
export class SearchBarComponent {
  @Input() fieldId = 'food-search';
  @Input() value = '';
  @Output() readonly search = new EventEmitter<string>();
  @Output() readonly submitQuery = new EventEmitter<string>();

  update(query: string): void {
    this.value = query;
    this.search.emit(query);
  }

  submit(event: Event): void {
    event.preventDefault();
    this.submitQuery.emit(this.value);
  }
}
