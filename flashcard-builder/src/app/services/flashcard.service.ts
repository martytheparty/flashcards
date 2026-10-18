import { signal, Signal, Service, WritableSignal } from '@angular/core';
import { FlashCard } from '../types/interfaces/voice-recognition.interfaces';

@Service()
export class FlashcardService {
    private _flashcardList: WritableSignal<FlashCard[]> = signal([]);
    readonly flashcardList: Signal<FlashCard[]> = this._flashcardList.asReadonly();

    private _currentPrompt: WritableSignal<string> = signal('');
    readonly currentPrompt: Signal<string> = this._currentPrompt.asReadonly();

    private _currentResponse: WritableSignal<string> = signal('');
    readonly currentResponse: Signal<string> = this._currentResponse.asReadonly();



    createFlashcard(question: string, answer: string): void {
        const flashcards: FlashCard[] = this._flashcardList();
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

    deleteFlashcard(position: number): void {
        this._flashcardList.update(
            (flashcards: FlashCard[]) =>
            {
                return flashcards
                .filter(card => card.position !== position)
                .map((card, i) => ({ ...card, position: i }))
            }
        );
    }

    editFlashcard(flashcard: FlashCard): void {
        this._flashcardList.update(list => {
            const newList: FlashCard[] = [];

            for (const card of list) {
                if (card.position === flashcard.position) {
                    newList.push(flashcard);
                } else {
                    newList.push(card);
                }
            }

            return newList;
        });
    }

    createFromCurrent(): void {
        this.createFlashcard(this.currentPrompt(), this.currentResponse());
    }

    currentEditPrompt(prompt: string): void {
        this._currentPrompt.set(prompt);
    }

    currentEditResponse(response: string): void {
        this._currentPrompt.set(response);
    }

}
