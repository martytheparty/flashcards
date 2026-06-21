import {
  inject,
  Component,
  ChangeDetectionStrategy
} from '@angular/core';

import { CommandPublishService } from '../../../services/command-publish.service';

@Component({
  selector: 'app-response',
  imports: [],
  templateUrl: './response.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './response.scss',
})
export class Response {
  commandPublishService: CommandPublishService = inject(CommandPublishService);
}
