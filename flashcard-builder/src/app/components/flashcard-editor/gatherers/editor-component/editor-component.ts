import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  InputSignal,
  OnChanges,
  SimpleChanges,
  ViewChild
} from '@angular/core';

import * as MONACO from 'monaco-editor';
// As of 10/10/2026, getting Monaco to load properly required creating
// monaco-workers.d.ts. This workaround may no longer be necessary
// in future versions of Angular, Monaco, or TypeScript.
//
// Import Monaco's editor and JSON language workers as Web Workers.
// The package subpaths follow Monaco's exports, and ?worker lets Angular/Vite bundle them.
// These imports depend on monaco-workers.d.ts, which declares the TypeScript module types for ?worker imports.
import EditorWorker from 'monaco-editor/editor/editor.worker.js?worker';
import JsonWorker from 'monaco-editor/language/json/json.worker.js?worker';
import { FlashcardService } from '../../../../services/flashcard.service';
import { EditorInputType } from '../../../../types/types/editor-input.types';



@Component({
  selector: 'app-gatherer-editor-component',
  imports: [],
  templateUrl: './editor-component.html',
  styleUrl: './editor-component.scss',
})
export class GathererEditorComponent implements AfterViewInit, OnChanges {

  @ViewChild('editor', { static: true }) private editorElement!: ElementRef<HTMLDivElement>;

  flashcardService: FlashcardService = inject(FlashcardService);

  private editor!: MONACO.editor.IStandaloneCodeEditor;
  userText = input.required<string>();
  collectionType: InputSignal<EditorInputType> = input.required<EditorInputType>();

  ngAfterViewInit(): void {
    (globalThis as any).MonacoEnvironment = {
      getWorker(_workerId: string, label: string): Worker {
        if (label === 'json') {
          return new JsonWorker();
        }

        return new EditorWorker();
      }
    };

    this.editor = MONACO.editor.create(
        this.editorElement.nativeElement,
        {
          value: this.userText(),
          //language: 'json',
          theme: 'vs-dark',
          automaticLayout: true
        }
      );

      this.editor.onDidChangeModelContent((e: MONACO.editor.IModelContentChangedEvent) => {
          const text: string = this.editor.getValue();

          this.flashcardService.currentEdit(text, this.collectionType());
      })
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['userText']) {
      if (this.editor) {
        this.editor.setValue(changes['userText'].currentValue);
      }
    }
  }
}
