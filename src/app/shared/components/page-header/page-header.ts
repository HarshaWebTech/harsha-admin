import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  imports: [],
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss'
})
export class PageHeaderComponent {

  title = input.required<string>();

  subtitle = input('');

  buttonText = input('');

  showButton = input(false);

}