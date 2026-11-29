import { 
  Injectable,
  Signal,
  WritableSignal,
  signal
} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CommandPublishService {
  commandMessage: WritableSignal<string> = signal("");

  private _exportRequestSignal: WritableSignal<number> = signal<number>(0);
  readonly exportRequestSignal: Signal<number> = this._exportRequestSignal.asReadonly(); 

  publishExportRequest(): void {
    this._exportRequestSignal.update( (currentCount: number) => currentCount + 1 );
  }

  publishSignal(command: string): void {
    this.commandMessage.set(command);
  }
}
