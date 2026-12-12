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

  private _importRequestSignal: WritableSignal<number> = signal<number>(0);
  readonly importRequestSignal: Signal<number> = this._importRequestSignal.asReadonly();

  private _importResultsSignal: WritableSignal<FileReader | undefined> = signal<FileReader | undefined>(undefined);
  readonly importResultsSignal: Signal<FileReader | undefined> = this._importResultsSignal.asReadonly();

  private _importResultsSignalCount: WritableSignal<number> = signal<number>(0);
  readonly importResultsSignalCount: Signal<number> = this._importResultsSignalCount.asReadonly();

  private _showEditorsSignal: WritableSignal<boolean> = signal<boolean>(true);
  readonly showEditorsSignal: Signal<boolean> = this._showEditorsSignal.asReadonly();

  toggleShowEditor(): void {
    this._showEditorsSignal.update( (show: boolean) => !show );
  }

  publishExportRequest(): void {
    this._exportRequestSignal.update( (currentCount: number) => currentCount + 1 );
  }

  publishImportRequest(): void {
    this._importRequestSignal.update( (currentCount: number) => currentCount + 1 );
  }

  publishSignal(command: string): void {
    this.commandMessage.set(command);
  }

  setImportResults(fileReader: FileReader): void {
      //  the new uploaded file
      this._importResultsSignal.set(fileReader);
      // anounces that there was a new file uploaded
      this._importResultsSignalCount.update(count => count + 1);
  }
}
