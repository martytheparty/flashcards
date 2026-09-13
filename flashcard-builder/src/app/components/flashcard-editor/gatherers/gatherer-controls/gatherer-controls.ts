import { Component, inject, effect } from '@angular/core';
import { GathererControlsPublishService } from '../../../../services/gatherer-controls-publish.service';
import { GathererCommandType } from '../../../../types/types/gatherer-controls.types';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-gatherer-controls',
  imports: [
    MatButtonModule
  ],
  providers: [],
  templateUrl: './gatherer-controls.html',
  styleUrl: './gatherer-controls.scss',
})
export class GathererControls {
    gathererControlsPublishService: GathererControlsPublishService = inject(GathererControlsPublishService);
    currentCommand!: GathererCommandType;

    constructor() {
      effect( () => {
        this.currentCommand = this.gathererControlsPublishService.gathererControlMessage();

      } );
    }

    toggleControl(): void {
      if(this.currentCommand === 'append'){
        this.gathererControlsPublishService.publishSignal('overwrite');
      } else {
        this.gathererControlsPublishService.publishSignal('append');
      }
    }

    clearInformation(): void {
      this.gathererControlsPublishService.incrementClearCount();
    }

    toggleManualEditControl(): void {
      console.log("TOGGLE EDIT CONTROL");
    }

}
