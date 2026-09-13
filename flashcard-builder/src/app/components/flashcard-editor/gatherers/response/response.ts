import {
  effect,
  inject,
  Component,
  ChangeDetectionStrategy
} from '@angular/core';

import { CommandPublishService } from '../../../../services/command-publish.service';
import { GathererControls } from '../gatherer-controls/gatherer-controls';
import { GathererControlsPublishService } from '../../../../services/gatherer-controls-publish.service';
import { VoiceRecognitionService } from '../../../../services/voice-recognition.service';
import { GATHERER_COMMANDS } from '../../../../types/types/gatherer-controls.types';
import { GathererViewerComponent } from '../viewer-component/viewer-component';
import { GathererEditorComponent } from '../editor-component/editor-component';

@Component({
  selector: 'app-response',
  providers: [
      GathererControlsPublishService
  ],
  imports: [
    GathererControls,
    GathererViewerComponent,
    GathererEditorComponent
  ],
  templateUrl: './response.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './response.scss',
})
export class Response {

  commandPublishService: CommandPublishService = inject(CommandPublishService);
  voiceRecognitionService: VoiceRecognitionService = inject(VoiceRecognitionService);
  gathererControlsPublishService: GathererControlsPublishService = inject(GathererControlsPublishService);

  previousCommand: string = "";
  currentCommand: string = "";
  currentVoiceText: string = "";

  clearCount: number = 0;

  initialized = false;

  constructor(){
    effect(  () => {
      // 📞
      this.currentCommand = this.commandPublishService.commandMessage();
      // 📞
      this.voiceRecognitionService.voiceRecognitionTranscriptsSignal();
      // 📞
      const currentControlCommand = this.gathererControlsPublishService.gathererControlMessage();
      // 📞
      const currentCount = this.gathererControlsPublishService.clearCommandCount();
      
      if (
        this.currentCommand === 'response' 
        && this.previousCommand === 'response'
      ) {
          this.updateVoiceResult();
      } 
      this.previousCommand = this.currentCommand;

      if (currentCount > this.clearCount) {
        this.currentVoiceText = "";
        this.clearCount = currentCount;
      }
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
      const lastText = this.voiceRecognitionService.voiceRecognitionTranscriptsSignal()[count - 1];
      const mode = this.gathererControlsPublishService.gathererControlMessage();

      // This is how we overwrite
      if (mode === GATHERER_COMMANDS.APPEND) {
        this.currentVoiceText = this.currentVoiceText + lastText;  
      } else { // OVERWRITE MODE
        this.currentVoiceText = lastText;
      }
    }
  }
}
