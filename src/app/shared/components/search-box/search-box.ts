import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-search-box',
  imports: [],
  templateUrl: './search-box.html',
  styleUrl: './search-box.scss'
})
export class SearchBoxComponent {

  placeholder = input('Search...');

  valueChanged = output<string>();

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.valueChanged.emit(value);
  }

}