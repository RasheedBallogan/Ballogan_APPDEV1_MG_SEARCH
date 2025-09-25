import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBar } from './search-bar/search-bar';
import { SearchResults } from './search-results/search-results';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, SearchBar, SearchResults],
  template: `
    <app-search-bar (search)="query = $event"></app-search-bar>
    <app-search-results [query]="query"></app-search-results>
  `
})
export class AppComponent {
  query: string = '';
}
