import {
  Component,
  input
} from '@angular/core';

@Component({
  selector: 'app-gatherer-viewer-component',
  imports: [],
  templateUrl: './viewer-component.html',
  styleUrl: './viewer-component.scss',
})
export class GathererViewerComponent {
  userText = input.required<string>();
}
