import { 
  Component,
  input,
  signal,
  WritableSignal,
} from '@angular/core';
import { FlashCard } from '../../../../types/interfaces/voice-recognition.interfaces';

@Component({
  selector: 'app-card-attribute-editor-component',
  imports: [],
  templateUrl: './card-attribute-editor-component.html',
  styleUrl: './card-attribute-editor-component.scss',
})
export class CardAttributeEditorComponent {
    public cardSignal = input.required<FlashCard>(); 
    public modeSignal = input.required<'question' | 'answer'>();

    public entryModesSignal: WritableSignal<boolean> = signal<boolean>(false);

    editFlashcard(): void {
      this.entryModesSignal.set(true);
    }

    hideInputElement(): void {
      this.entryModesSignal.set(false);
    }

    getContent(): string {
      let content = "";

      if(this.modeSignal() === 'question') {
        content = this.cardSignal().question;
      } else {
        content = this.cardSignal().answer;
      }

      return content;
    }

    updateContent(newValue: string): void {
      if(this.modeSignal() === 'question') {
        this.cardSignal().question = newValue;
      } else {
        this.cardSignal().answer = newValue;
      }
    }
}
