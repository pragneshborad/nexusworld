import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Message {
  text: string;
  sender: 'user' | 'bot';
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {

  constructor() { }

  getResponse(message: string): Observable<Message> {
    const botMessage: Message = {
      text: `You said: "${message}". This is a basic response.`,
      sender: 'bot'
    };
    return of(botMessage).pipe(delay(1000));
  }
}
