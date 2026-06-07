import {
  inject,
  Component
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommandPublishService } from '../../../services/command-publish.service';

@Component({
  selector: 'app-controls',
  imports: [
    MatIconModule,
    MatButtonModule,
    MatToolbarModule
  ],
  templateUrl: './controls.html',
  styleUrl: './controls.scss',
})
export class Controls {
  commandPublishService: CommandPublishService = inject(CommandPublishService);

  selectPrompt(): void
  {
    // ☎️ 
    this.commandPublishService.publishSignal("prompt");
  }

  selectResponse(): void
  {
    // ☎️ 
    this.commandPublishService.publishSignal("response");
  }
}
