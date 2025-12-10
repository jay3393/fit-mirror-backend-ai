# Project Context

## Purpose
FitMirror Backend AI is a REST API backend that powers a "Virtual Wardrobe" experience across two frontend applications: a Google Chrome extension and a web application. The backend enables users to:

- **Upload their avatar image** as a baseline for AI-powered outfit visualization
- **Save apparel items** (standalone clothing images or photos of models wearing apparel) to a virtual collection
- **Generate AI-powered outfit visualizations** by combining the user's avatar with selected apparel items using Google Gemini's Imagen API (Nano Banana Pro model).

The core value proposition is leveraging AI image generation to help users visualize how clothing items would look on their own body/avatar.

## Tech Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API routing
- **Serverless**: Firebase Functions for deployment
- **Storage**: Firebase Storage for user avatars and apparel images
- **AI/ML**: Google Gemini Imagen API (Nano Banana Pro model) for AI image generation/editing
- **Authentication**: Firebase Auth (assumed for user context)

## Project Conventions

### Code Style
- TypeScript strict mode enabled
- Use ES6+ features (async/await, arrow functions, destructuring)
- Naming conventions:
  - `camelCase` for variables and functions
  - `PascalCase` for classes and interfaces
  - `SCREAMING_SNAKE_CASE` for constants
- File naming: `kebab-case.ts` for files, `kebab-case/` for directories

### Architecture Patterns
- **Layered Architecture**:
  - **Routes Layer**: Express route handlers for HTTP request/response handling
  - **Service Layer**: Business logic for processing requests from both Chrome extension and webapp clients
  - **AI Service Layer**: Dedicated layer for Google Gemini/Imagen API interactions with system prompts for safe and accurate image generation
  - **Repository Layer**: Firebase Storage and Firestore data access

- **Shared Request Schemas**: Both Chrome extension and webapp use identical API request/response schemas since they represent the same UI functionality in different form factors

- **Separation of Concerns**:
  - Keep AI prompt engineering isolated in the AI Service layer
  - Business validation in Service layer
  - HTTP concerns (validation, error handling) in Routes layer

### Testing Strategy
- Unit tests for service layer business logic
- Integration tests for API endpoints
- Mock external dependencies (Firebase, Gemini API) in tests

### Git Workflow
- Feature branches off `main`
- Conventional commits: `feat:`, `fix:`, `chore:`, `docs:`
- Pull requests with code review before merge

## Domain Context

### Virtual Wardrobe Concept
Users maintain a digital collection of apparel items. Each item can be a:
- **Standalone apparel image**: Just the clothing item photographed
- **Model-wearing image**: A photo of someone (model) wearing the apparel

### Apparel Metadata
Alongside each apparel image upload, metadata is a critical request field that provides context about the item:
- **Name**: Display name for the apparel item
- **Brand**: The brand/manufacturer of the apparel
- **Type**: Category of apparel (e.g., shirt, jacket, pants, ring, hat, shoes)
- Additional metadata fields may include color, size, style tags, etc.

This metadata is essential for organizing the wardrobe, enabling filtering/search, and potentially informing AI generation prompts.

### Avatar System
Users upload a personal image that becomes their "base avatar". This image is used as the foundation for AI-generated outfit visualizations where selected apparel items are digitally applied to their likeness.

### AI Generation Flow
1. User selects their uploaded avatar as the base
2. User selects one or more "wear" items from their collection
3. Optionally provides a text prompt for styling guidance
4. System combines inputs and calls Imagen API to generate the final outfit visualization

### Chrome Extension Side Panel
The Chrome extension utilizes the Side Panel API to provide an always-accessible interface for saving apparel items straight from the web page,browsing items, managing the wardrobe, and generating outfits without leaving the current webpage.

## Important Constraints
- **AI Safety**: All image generation must go through safe prompt engineering to prevent inappropriate content generation
- **Image Size Limits**: Firebase Storage has upload size limits; validate image sizes before upload
- **API Rate Limits**: Google Imagen API has rate limits that need to be handled gracefully
- **CORS**: Must handle cross-origin requests from both Chrome extension and webapp
- **User Context**: All uploads and generations must be associated with authenticated users

## External Dependencies
- **Google Cloud Imagen API**: Primary AI service for image generation/editing (Nano Banana Pro model)
- **Firebase Functions**: Serverless compute platform for API hosting
- **Firebase Storage**: Object storage for user images and apparel uploads
- **Firebase Auth**: User authentication and authorization

## Core API Endpoints

### Upload Endpoints

#### POST `/upload/avatar`
Accepts a user image upload to serve as the baseline avatar for outfit generation.
- **Request**: `userId`, `image` (base64), `contentType`
- **Response**: `avatarId`

#### POST `/upload/wear`
Accepts apparel images with metadata to add to the user's virtual wardrobe.
- **Request**: `userId`, `image` (base64), `contentType`, `metadata` (product_name, brand, type required; price, product_url optional)
- **Response**: `wearId`, `metadata`, `uploadedAt`

### Avatar Management Endpoints

#### GET `/:userId/avatars`
Returns list of all avatars uploaded by the user.
- **Response**: Array of `{ avatarId, uploadedAt }`

#### DELETE `/:userId/avatars/:avatarId`
Removes an avatar from the user's profile.
- **Response**: `{ success: true }`

### Wardrobe Management Endpoints

#### GET `/:userId/wardrobe`
Returns list of all apparel items in the user's wardrobe.
- **Response**: Array of `{ wearId, metadata, uploadedAt }`

#### DELETE `/:userId/wardrobe/:wearId`
Removes an apparel item from the user's wardrobe.
- **Response**: `{ success: true }`

### Generation Endpoint

#### POST `/generate`
Combines user's avatar with selected apparel items for AI outfit generation.
- **Request**: `userId`, `avatarId`, `wearIds` (array), `prompt` (optional)
- **Response**: `generationId`, `imageUrl`, `generatedAt`

Makes API call to Google Gemini Imagen (Nano Banana Pro) to generate the visualization.

