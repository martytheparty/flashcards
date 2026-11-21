import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { FlashcardService } from '../../../services/flashcard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-list-table-component',
  imports: [
    MatTableModule,
    CommonModule
  ],
  templateUrl: './card-list-table-component.html',
  styleUrl: './card-list-table-component.scss',
})
export class CardListTableComponent {

  flashcardService: FlashcardService = inject(FlashcardService);

}


