import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { VoiceRecognitionService } from './services/voice-recognition.service';
import { ToggleRecognition } from './components/toggle-recognition/toggle-recognition';

import { MatToolbarModule } from '@angular/material/toolbar';
import { FlashcardEditor } from './components/flashcard-editor/flashcard-editor';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    ToggleRecognition,
    MatToolbarModule,
    FlashcardEditor
  ],
})
export class App {

  voiceRecognitionService: VoiceRecognitionService = inject(VoiceRecognitionService);

}
