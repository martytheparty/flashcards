import {
  inject,
  Component
} from '@angular/core';

import { CommandPublishService } from '../../../services/command-publish.service';

@Component({
  selector: 'app-response',
  imports: [],
  templateUrl: './response.html',
  styleUrl: './response.scss',
})
export class Response {
  commandPublishService: CommandPublishService = inject(CommandPublishService);
}
