# FitMirror Backend API

A REST API backend for the FitMirror "Virtual Wardrobe" application. This service powers both a Google Chrome extension and a web application, enabling users to:

- **Upload avatar images** as a baseline for AI-powered outfit visualization
- **Save apparel items** (clothing images with metadata) to a virtual wardrobe
- **Generate AI outfit visualizations** combining avatars with selected apparel

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Serverless**: Firebase Functions (compatible)
- **Validation**: Zod for request schema validation
- **AI Service**: Google Gemini Imagen API (Nano Banana Pro) - *currently mocked*

## Quick Start

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
cd functions
npm install
```

### Run Locally

```bash
npm run dev
```

The API will start at `http://localhost:3000`.

### Build

```bash
npm run build
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/upload/avatar` | Upload user avatar image |
| POST | `/upload/wear` | Upload apparel with metadata |
| POST | `/generate` | Generate AI outfit visualization |
| GET | `/:userId/avatars` | List user's avatars |
| DELETE | `/:userId/avatars/:avatarId` | Delete an avatar |
| GET | `/:userId/wardrobe` | List user's wardrobe items |
| DELETE | `/:userId/wardrobe/:wearId` | Delete a wardrobe item |

📄 **See [functions/ENDPOINTS.md](functions/ENDPOINTS.md) for complete cURL examples you can copy-paste into Postman.**

## Project Structure

```
functions/
├── src/
│   ├── index.ts          # Express app entry point
│   ├── types/            # TypeScript type definitions
│   ├── schemas/          # Zod validation schemas
│   ├── dao/              # Data Access Objects (mock implementations)
│   ├── services/         # Business logic layer
│   ├── routes/           # Express route handlers
│   └── middleware/       # Validation & error handling
├── ENDPOINTS.md          # REST endpoint documentation with cURLs
├── API.md                # Detailed API documentation
└── package.json
```

## Architecture

The API uses a layered architecture for clean separation of concerns:

```
Routes → Services → DAO → (Mock Storage / Firebase)
            ↓
        AI Service → (Mock / Gemini API)
```

- **DAO Layer**: Abstract interfaces with mock implementations, designed for seamless Firebase transition
- **Service Layer**: Business logic shared between Chrome extension and webapp
- **Validation**: Zod schemas provide runtime request validation with detailed error messages

## Development

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run lint` | Run ESLint |
| `npm run serve` | Build and run Firebase emulator |

### Testing with Postman/Insomnia

1. Start the dev server: `npm run dev`
2. Open [functions/ENDPOINTS.md](functions/ENDPOINTS.md)
3. Copy-paste cURL commands into Postman or use the Import feature

## Current Status

🟢 **MVP Complete** - All endpoints functional with mock services

### Next Steps

- [ ] Set up Firebase project and connect real Firestore/Storage
- [ ] Integrate Google Gemini Imagen API for real AI generation
- [ ] Add Firebase Authentication
- [ ] Deploy to Firebase Functions

## License

ISC
