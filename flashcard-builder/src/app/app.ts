import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { VoiceRecognitionService } from './services/voice-recognition.service';
import { ToggleRecognition } from './components/toggle-recognition/toggle-recognition';

import { MatToolbarModule } from '@angular/material/toolbar';
import { FlashcardEditor } from './components/flashcard-editor/flashcard-editor';
import { CardListTableComponent } from './components/flashcard-list/card-list-table-component/card-list-table-component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    ToggleRecognition,
    MatToolbarModule,
    FlashcardEditor,
    CardListTableComponent
  ],
})
export class App {

  voiceRecognitionService: VoiceRecognitionService = inject(VoiceRecognitionService);

}
