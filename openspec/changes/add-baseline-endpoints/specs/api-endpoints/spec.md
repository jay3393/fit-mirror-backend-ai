## ADDED Requirements

### Requirement: Avatar Upload Endpoint
The system SHALL provide a `POST /upload/avatar` endpoint that accepts a user's image to serve as their base avatar for outfit generation.

**Request Schema**:
- `userId`: User identifier (required, passed for mock phase)
- `image`: Base64-encoded image data (required)
- `contentType`: MIME type (e.g., "image/jpeg", "image/png") (required)

**Response Schema**:
- `avatarId`: Unique identifier for the uploaded avatar

#### Scenario: Successful avatar upload
- **WHEN** a valid image is provided via POST `/upload/avatar`
- **THEN** the system returns a 200 response with `avatarId`

#### Scenario: Invalid image format
- **WHEN** an invalid or missing image is provided
- **THEN** the system returns a 400 response with error details

---

### Requirement: List Avatars Endpoint
The system SHALL provide a `GET /:userId/avatars` endpoint that returns all avatars uploaded by the specified user.

**Response Schema**:
- `avatars`: Array of avatar objects containing:
  - `avatarId`: Unique identifier
  - `uploadedAt`: ISO timestamp

#### Scenario: User has avatars
- **WHEN** GET `/:userId/avatars` is called for a user with uploaded avatars
- **THEN** the system returns a 200 response with the list of avatars

#### Scenario: User has no avatars
- **WHEN** GET `/:userId/avatars` is called for a user with no avatars
- **THEN** the system returns a 200 response with an empty array

---

### Requirement: Delete Avatar Endpoint
The system SHALL provide a `DELETE /:userId/avatars/:avatarId` endpoint that removes an avatar from the user's profile.

**Response Schema**:
- `success`: Boolean indicating deletion success

#### Scenario: Successful avatar deletion
- **WHEN** DELETE `/:userId/avatars/:avatarId` is called with a valid avatarId
- **THEN** the system returns a 200 response with `success: true`

#### Scenario: Avatar not found
- **WHEN** DELETE is called with an avatarId that does not exist
- **THEN** the system returns a 404 response with error details

---

### Requirement: Wear Upload Endpoint
The system SHALL provide a `POST /upload/wear` endpoint that accepts apparel images along with metadata to add items to the user's virtual wardrobe.

**Request Schema**:
- `userId`: User identifier (required)
- `image`: Base64-encoded image data (required)
- `contentType`: MIME type (required)
- `metadata`: Object containing:
  - `product_name`: Display name for the apparel (required)
  - `brand`: Brand name (required)
  - `type`: Apparel category - "shirt", "pants", "jacket", "shoes", "accessory", "ring", "hat", etc. (required)
  - `price`: Price of the item (optional)
  - `product_url`: URL to product page (optional)

**Response Schema**:
- `wearId`: Unique identifier for the uploaded wear item
- `metadata`: Echo of stored metadata
- `uploadedAt`: ISO timestamp

#### Scenario: Successful wear upload with metadata
- **WHEN** a valid image and metadata are provided via POST `/upload/wear`
- **THEN** the system returns a 200 response with `wearId` and stored metadata

#### Scenario: Missing required metadata
- **WHEN** required metadata fields (product_name, brand, type) are missing
- **THEN** the system returns a 400 response with validation error details

---

### Requirement: List Wardrobe Endpoint
The system SHALL provide a `GET /:userId/wardrobe` endpoint that returns all apparel items in the user's wardrobe.

**Response Schema**:
- `items`: Array of wear objects containing:
  - `wearId`: Unique identifier
  - `metadata`: Stored metadata object
  - `uploadedAt`: ISO timestamp

#### Scenario: User has wardrobe items
- **WHEN** GET `/:userId/wardrobe` is called for a user with items
- **THEN** the system returns a 200 response with the list of items

#### Scenario: User has empty wardrobe
- **WHEN** GET `/:userId/wardrobe` is called for a user with no items
- **THEN** the system returns a 200 response with an empty array

---

### Requirement: Delete Wardrobe Item Endpoint
The system SHALL provide a `DELETE /:userId/wardrobe/:wearId` endpoint that removes an apparel item from the user's wardrobe.

**Response Schema**:
- `success`: Boolean indicating deletion success

#### Scenario: Successful wear deletion
- **WHEN** DELETE `/:userId/wardrobe/:wearId` is called with a valid wearId
- **THEN** the system returns a 200 response with `success: true`

#### Scenario: Wear item not found
- **WHEN** DELETE is called with a wearId that does not exist
- **THEN** the system returns a 404 response with error details

---

### Requirement: Generate Endpoint
The system SHALL provide a `POST /generate` endpoint that combines a user's avatar with selected apparel items to generate an AI-powered outfit visualization.

**Request Schema**:
- `userId`: User identifier (required)
- `avatarId`: Reference to previously uploaded avatar (required)
- `wearIds`: Array of wear item IDs to apply to the avatar (required, min 1)
- `prompt`: Optional text prompt for styling guidance (optional)

**Response Schema**:
- `generationId`: Unique identifier for this generation request
- `imageUrl`: URL to the generated image (mock: placeholder URL)
- `generatedAt`: ISO timestamp

#### Scenario: Successful outfit generation
- **WHEN** valid `avatarId` and `wearIds` array are provided via POST `/generate`
- **THEN** the system returns a 200 response with `generationId` and mock `imageUrl`

#### Scenario: Invalid avatar reference
- **WHEN** an `avatarId` that does not exist is provided
- **THEN** the system returns a 404 response with error details

#### Scenario: Invalid wear reference
- **WHEN** any `wearId` in the array does not exist
- **THEN** the system returns a 404 response indicating which items were not found

---

### Requirement: Mock DAO Architecture
The system SHALL implement a mock Data Access Object (DAO) layer that simulates Firebase Firestore and Storage operations to enable local testing without Firebase setup.

**Design Pattern**:
- Abstract DAO interfaces (IAvatarDao, IWearDao, IGenerationDao)
- Mock implementations using in-memory Maps
- Factory pattern for easy swapping to real Firebase implementations

**Mock Behaviors**:
- Mock DAO generates deterministic UUIDs for all entities
- Data persists in-memory for the duration of the server session
- Structure mirrors Firestore document/collection patterns

#### Scenario: Mock DAO stores and retrieves data
- **WHEN** data is saved via mock DAO
- **THEN** it can be retrieved, listed, and deleted within the same session

#### Scenario: Mock DAO enables Firebase transition
- **WHEN** Firebase is configured
- **THEN** swapping the DAO factory to real implementations requires no service layer changes

---

### Requirement: Mock AI Service
The system SHALL implement a mock AI service that simulates Gemini Imagen API responses for local testing.

**Mock Behaviors**:
- Returns placeholder image URLs with predictable patterns
- Simulates processing delay (configurable)
- Logs input parameters for debugging

#### Scenario: Mock AI returns placeholder
- **WHEN** a generate request is processed by the mock AI service
- **THEN** it returns a placeholder URL (e.g., "https://placeholder.fitmirror.dev/generated/{generationId}.png")
