# GlobalTrade - Angular 16 Import/Export Business Website

A complete, production-ready Angular 16 application for an import-export business with integrated AI chatbot.

## Features

- 🏠 Multi-page website (Home, About, Services, Products, Blog, Contact)
- 🤖 AI-powered chatbot using Google Gemini API
- 📦 Product catalog with filtering
- 👤 Client portal with shipment tracking
- 📱 Fully responsive design with Tailwind CSS
- 🎨 Modern UI with animations

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Angular CLI 16

## Installation

1. Extract the project files
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/
│   │   ├── footer/
│   │   └── chatbot/
│   ├── pages/
│   │   ├── home/
│   │   ├── about/
│   │   ├── services/
│   │   ├── products/
│   │   ├── portal/
│   │   ├── blog/
│   │   └── contact/
│   ├── shared/
│   │   └── icons.ts
│   └── app.component.ts
├── assets/
├── styles.css
└── index.html
```

## Configuration

### Gemini API Key

To enable the AI chatbot, add your Google Gemini API key in:
`src/app/components/chatbot/chatbot.component.ts`

Replace the empty string with your API key:
```typescript
const apiKey = "YOUR_GEMINI_API_KEY_HERE";
```

## Build

To build the project for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Technologies Used

- Angular 16
- TypeScript
- Tailwind CSS
- Google Gemini AI API
- RxJS
- Angular Signals

## License

MIT License
