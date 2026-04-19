import { Component, signal, inject } from '@angular/core';
import { VoiceRecognitionService } from './services/voice-recognition.service';
import { ToggleRecognition } from './components/toggle-recognition/toggle-recognition';

import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [
    ToggleRecognition,
    MatToolbarModule
  ],
})
export class App {

  voiceRecognitionService: VoiceRecognitionService = inject(VoiceRecognitionService);

}
