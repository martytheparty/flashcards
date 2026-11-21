import {
  inject,
  Component,
  ChangeDetectionStrategy
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommandPublishService } from '../../../services/command-publish.service';
import { FlashcardService } from '../../../services/flashcard.service';

@Component({
  selector: 'app-controls',
  imports: [
    MatIconModule,
    MatButtonModule,
    MatToolbarModule
  ],
  templateUrl: './controls.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './controls.scss',
})
export class Controls {
  commandPublishService: CommandPublishService = inject(CommandPublishService);
  flashcardService: FlashcardService = inject(FlashcardService);

  selectPrompt(): void
  {
    // ☎️ 
    this.commandPublishService.publishSignal("prompt");
  }

  selectResponse(): void
  {
    // ☎️ 
    this.commandPublishService.publishSignal("response");
  }

}
