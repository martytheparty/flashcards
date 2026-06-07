import {
  inject,
  Component,
  effect
} from '@angular/core';

import { CommandPublishService } from '../../../services/command-publish.service';

@Component({
  selector: 'app-prompt',
  imports: [],
  templateUrl: './prompt.html',
  styleUrl: './prompt.scss',
})
export class Prompt {
  commandPublishService: CommandPublishService = inject(CommandPublishService);
  currentCommand: string = "";

  constructor(){
    effect(  () => {
      // 🦻
      this.currentCommand = this.commandPublishService.commandMessage();

    });
  }

}
