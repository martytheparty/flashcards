import {
  inject,
  Component,
  ChangeDetectionStrategy
} from '@angular/core';
import { Prompt } from './prompt/prompt';
import { Response} from './response/response';
import { Controls } from './controls/controls';
import { CommandPublishService } from '../../services/command-publish.service';

@Component({
  selector: 'app-flashcard-editor',
  imports: [
    Prompt,
    Response,
    Controls
],
  templateUrl: './flashcard-editor.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './flashcard-editor.scss',
})
export class FlashcardEditor {
  // IMPORT AND USE THE COMMAND PUBLISH HERE
    commandPublishService: CommandPublishService = inject(CommandPublishService);    
}
