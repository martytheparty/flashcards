import { 
    effect,
    signal,
    Signal,
    Service,
    WritableSignal,
    untracked
} from '@angular/core';
import { FlashCard } from '../types/interfaces/voice-recognition.interfaces';
import { EditorInputType } from '../types/types/editor-input.types';

@Service()
export class FlashcardService {
    private _flashcardList: WritableSignal<FlashCard[]> = signal([]);
    readonly flashcardList: Signal<FlashCard[]> = this._flashcardList.asReadonly();

    private _currentPrompt: WritableSignal<string> = signal('');
    readonly currentPrompt: Signal<string> = this._currentPrompt.asReadonly();

    private _currentResponse: WritableSignal<string> = signal('');
    readonly currentResponse: Signal<string> = this._currentResponse.asReadonly();

    private _createFlashcardSignal: WritableSignal<number> = signal(0);
    readonly createFlashcardSignal: Signal<number> = this._createFlashcardSignal.asReadonly();

    constructor() {
        effect( () => {
            this.createFromCurrent();
        } );
    }

    createFromCurrent(): void {
        if (this.createFlashcardSignal() > 0) {
            untracked(() => {
                this.createFlashcard(this.currentPrompt(), this.currentResponse());
            });
        }
    }


    createFlashcardRequest(): void {
        this._createFlashcardSignal.update(currentCount => {
                const newCount = currentCount + 1;
                return newCount;
            });
    }

    currentEdit(value: string, editorInputType: EditorInputType): void {
        if (editorInputType === 'Prompt') {
            this.currentEditPrompt(value);
        } else if (editorInputType === 'Response') {
            this.currentEditResponse(value);
        }
    }

    currentEditPrompt(prompt: string): void {
        this._currentPrompt.set(prompt);
    }

    currentEditResponse(response: string): void {
        this._currentResponse.set(response);
    }

    createFlashcard(question: string, answer: string): void {
        const flashcards: FlashCard[] = untracked(() => this.flashcardList());
        let position: number = 0;

        for (position = 0; position <= flashcards.length; position++) {
            let found: boolean = false;

            for (const card of flashcards) {
                if (card.position === position) {
                    found = true;
                    break;
                }
            }

            if (!found) {
                break;
            }
        }

        const flashcard: FlashCard = {
            position,
            question,
            answer
        };

        this.addFlashcard(flashcard);
    }

    addFlashcard(flashcard: FlashCard): void {
        this._flashcardList.update(flashcards => [...flashcards, flashcard]);
    }

    deleteFlashcard(flashcard: FlashCard): void {
        const updatedFlashcards = this._flashcardList()
            .filter(card => card.position !== flashcard.position);

        this._flashcardList.set(updatedFlashcards);
    }

}
