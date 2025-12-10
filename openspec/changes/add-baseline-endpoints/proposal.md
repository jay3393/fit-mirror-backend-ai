# Change: Add Baseline Endpoint APIs with Mock Services

## Why
We need to establish the foundational REST API structure for the FitMirror backend before integrating real Firebase and Gemini AI services. By implementing endpoints with mocked services, we can:
- Rapidly iterate on request/response schemas
- Test API structure locally without external dependencies
- Validate the viability of the API design early
- Ensure seamless transition to Firebase Functions when ready

## What Changes
- Set up Express.js server with TypeScript (Firebase Functions compatible structure)
- Implement seven REST endpoints with mock responses:
  - `POST /upload/avatar` - Upload avatar image (returns ID only)
  - `POST /upload/wear` - Upload apparel image + metadata
  - `POST /generate` - Generate outfit visualization
  - `GET /:userId/avatars` - List user's uploaded avatars
  - `DELETE /:userId/avatars/:avatarId` - Remove an avatar
  - `GET /:userId/wardrobe` - List user's wardrobe items
  - `DELETE /:userId/wardrobe/:wearId` - Remove a wardrobe item
- Create request/response schema validation for all endpoints
- Create layered architecture scaffolding:
  - Routes layer → Service layer → DAO layer (mock)
- Mock Firebase DAO layer for data persistence
- Mock AI service for generation endpoint
- No authentication for mock phase (Firebase Auth integration later)

## Testing
All endpoints will be testable via API platforms like **Postman** or **Insomnia**. Example requests and expected responses documented for each endpoint.

## Impact
- **Affected specs**: `api-endpoints` (new capability)
- **Affected code**: 
  - `functions/src/index.ts` - Entry point
  - `functions/src/routes/` - Route handlers
  - `functions/src/services/` - Business logic layer
  - `functions/src/dao/` - Data access layer with mock implementation
  - `functions/src/types/` - TypeScript interfaces
  - `functions/src/schemas/` - Request/response validation schemas

## Design Decisions
- **Avatar upload response**: Returns only `avatarId` (simple, client fetches details separately if needed)
- **Wear metadata fields**:
  - Required: `product_name`, `brand`, `type`
  - Optional: `price`, `product_url`
- **Generate endpoint**: Accepts `wearIds` as an array to support outfit combinations
- **Authentication**: Skipped for mock phase; userId passed in route params
- **DAO pattern**: Abstract interface with mock implementation, easily swappable to Firebase later
- **Schema validation**: Runtime validation using Zod with detailed field-level error messages

