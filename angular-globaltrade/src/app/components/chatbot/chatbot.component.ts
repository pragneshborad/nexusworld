import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService, Message } from '../../services/chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent {
  chatbotService = inject(ChatbotService);
  messages: Message[] = [];
  userInput = '';
  isOpen = false;

  toggleChat(): void {
    this.isOpen = !this.isOpen;
  }

  sendMessage(): void {
    if (this.userInput.trim()) {
      const userMessage: Message = { text: this.userInput, sender: 'user' };
      this.messages.push(userMessage);
      this.chatbotService.getResponse(this.userInput).subscribe(botMessage => {
        this.messages.push(botMessage);
      });
      this.userInput = '';
    }
  }
}