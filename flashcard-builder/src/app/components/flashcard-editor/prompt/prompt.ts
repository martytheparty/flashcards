import {
  inject,
  Component,
  effect,
  AfterViewInit,
  ChangeDetectionStrategy
} from '@angular/core';

import { CommandPublishService } from '../../../services/command-publish.service';
import { VoiceRecognitionService } from '../../../services/voice-recognition.service';

@Component({
  selector: 'app-prompt',
  imports: [],
  templateUrl: './prompt.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './prompt.scss',
})
export class Prompt implements AfterViewInit {
  commandPublishService: CommandPublishService = inject(CommandPublishService);
  voiceRecognitionService: VoiceRecognitionService = inject(VoiceRecognitionService);

  // make this into signal to attempt to avoid the c
  previousCommand: string = "";
  currentCommand: string = "";
  currentVoiceText: string = "";

  initialized = false; 

  constructor(){
    effect(  () => {
      // 📞
      this.currentCommand = this.commandPublishService.commandMessage();
      // 📞
      this.voiceRecognitionService.voiceRecognitionTranscriptsSignal();
      
      if (
        this.currentCommand === 'prompt' 
        && this.previousCommand === 'prompt'
      ) {
          this.updateVoiceResult();
      } 
      this.previousCommand = this.currentCommand;
    });
  }

  ngAfterViewInit(): void {
    this.initialized = true;
  }


  updateVoiceResult(): void {
    if (
      this.initialized 
      && this.voiceRecognitionService.voiceRecognitionTranscriptsSignal().length > 0
    ) {
      const count = this.voiceRecognitionService.voiceRecognitionTranscriptsSignal().length;
      const voiceText: string 
      = this.voiceRecognitionService.voiceRecognitionTranscriptsSignal()[count - 1];
      this.currentVoiceText = voiceText;
    }

  }

}
