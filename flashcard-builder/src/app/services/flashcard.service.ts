import { 
    effect,
    inject,
    signal,
    Signal,
    Service,
    WritableSignal,
    untracked
} from '@angular/core';
import { FlashCard } from '../types/interfaces/voice-recognition.interfaces';
import { EditorInputType } from '../types/types/editor-input.types';
import { CommandPublishService } from './command-publish.service';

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

    // Dependencies
    private commandPublishService: CommandPublishService = inject(CommandPublishService);

    // Internal State
    private createFlashedPublishCount = 0;  // The number of times this service has created a flashcard
    private exportRequestCount = 0; // The number of times this service has performed an export

    constructor() {
        effect( () => {
            this.registerEffects();

            untracked(() => { // Prevents Tracking 
                this.createFlashCardFromCurrent();
                this.exportCurrentList();
             })
        } );
    }

    registerEffects(): void {
        this.createFlashcardSignal(); // run the effect anytime the create a flashcard is executed
        this.commandPublishService.exportRequestSignal(); // run the effect anytime the publish export is executed
    }

    createFlashCardFromCurrent(): void {
        if (this.createFlashcardSignal() > this.createFlashedPublishCount) { // 💂guard against non-relevent effect signals
            this.createFlashedPublishCount = this.createFlashcardSignal();
            this.createFlashcard(this.currentPrompt(), this.currentResponse());
        }
    }

    exportCurrentList(): void {
        if (this.commandPublishService.exportRequestSignal() > this.exportRequestCount) { // 💂guard against non-relevent effect signals
            this.exportRequestCount = this.commandPublishService.exportRequestSignal();
            const json: FlashCard[] = this.flashcardList();
            const fileName = "flashcards.json";
            this.downloadJson(json, fileName);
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

    downloadJson(json: object, fileName: string): void {
        const jsonString = JSON.stringify(json, null, 4);
        const blob = new Blob(
            [jsonString],
            { type: 'application/json' }
        );

        const url = URL.createObjectURL(blob);
        const anchorElement = document.createElement('a');

        anchorElement.href = url;
        anchorElement.download = fileName;

        anchorElement.click();

        URL.revokeObjectURL(url);
    }

}
