import { Injectable, WritableSignal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CommandPublishService {
  commandMessage: WritableSignal<string> = signal("");

  publishSignal(command: string): void {
    this.commandMessage.set(command);
  }
}
