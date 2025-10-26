import { Component, ChangeDetectionStrategy, signal, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ICONS } from '../../../shared/icons';

import { environment } from '../../../../environments/environment';

import { SafeHtmlPipe } from '../../../shared/safe-html.pipe';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, SafeHtmlPipe],
  templateUrl: './chatbot.component.html', // Changed from 'template'
  styleUrls: ['./chatbot.component.css'],   // Changed from 'styles'
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatbotComponent {
  @Input() isOpen: boolean = false;
  @Output() close = new EventEmitter<void>();

  ICONS = ICONS;
  userInput = '';
  isLoading = signal(false);
  messages = signal<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: 'Hello! How can I help you with your import/export needs today?' }
  ]);
  suggestions = ['What services do you offer?', 'How does customs clearance work?', 'Tell me about freight forwarding.'];

  async sendMessage() {
    if (!this.userInput.trim()) return;
    
    const userMessage = this.userInput;
    this.messages.update(m => [...m, { role: 'user', text: userMessage }]);
    this.userInput = '';
    this.isLoading.set(true);

    try {
      const response = await this.callGeminiApi(userMessage);
      this.messages.update(m => [...m, { role: 'model', text: response }]);
    } catch (error) {
      console.error('Gemini API call failed', error);
      this.messages.update(m => [...m, { role: 'model', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      this.isLoading.set(false);
    }
  }
  
  sendSuggestion(suggestion: string) {
    this.userInput = suggestion;
    this.sendMessage();
  }

  async callGeminiApi(userQuery: string): Promise<string> {
    const apiKey = environment.geminiApiKey;
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const systemPrompt = "You are a friendly and professional AI assistant for 'Nexus World.', a major import-export company. Your goal is to answer user questions about the company's services (Import, Export, Customs Clearance, Freight Forwarding, Supply Chain Consulting), help them with general trade inquiries, and qualify potential leads. Keep your answers concise, helpful, and focused on international trade and logistics. Format your answers as a pointwise list whenever possible. Use Google Search to find recent information if needed.";

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
    };

    // Exponential backoff for retries
    let response;
    for (let i = 0; i < 4; i++) {
        try {
            response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (response.ok) break;
        } catch (error) {
            // ignore fetch errors and retry
        }
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
    }
    
    if (!response || !response.ok) {
        throw new Error('API request failed after multiple retries.');
    }

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
        throw new Error('Invalid response structure from API');
    }
    return text;
  }
}
