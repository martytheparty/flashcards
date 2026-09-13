import { Service, Signal, WritableSignal, signal } from '@angular/core';
import { GathererCommandType, GATHERER_COMMANDS } from '../types/types/gatherer-controls.types';

@Service({ autoProvided: false})
export class GathererControlsPublishService {
  gathererControlMessage: WritableSignal<GathererCommandType> = signal(GATHERER_COMMANDS.APPEND);
  
  _clearCommandCount: WritableSignal<number> = signal(0);
  readonly clearCommandCount: Signal<number> = this._clearCommandCount.asReadonly();

  // add a new signal for manual edit


  publishSignal(command: GathererCommandType): void {
    this.gathererControlMessage.set(command);
  }

  incrementClearCount(): void {
    this._clearCommandCount.update(value => value + 1);
  }

}
