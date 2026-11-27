import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { FlashcardService } from '../../../services/flashcard.service';
import { CommonModule } from '@angular/common';
import { CardAttributeEditorComponent } from './card-attribute-editor-component/card-attribute-editor-component';

@Component({
  selector: 'app-card-list-table-component',
  imports: [
    MatTableModule,
    CommonModule,
    CardAttributeEditorComponent
  ],
  templateUrl: './card-list-table-component.html',
  styleUrl: './card-list-table-component.scss',
})
export class CardListTableComponent {

  flashcardService: FlashcardService = inject(FlashcardService);

}


