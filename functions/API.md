# FitMirror API Documentation

Base URL: `http://localhost:3000` (development)

## Health Check

```bash
curl http://localhost:3000/health
```

Response:
```json
{"status":"ok","timestamp":"2025-12-09T23:54:11.314Z"}
```

---

## Upload Endpoints

### POST /upload/avatar

Upload a user avatar image.

**Request:**
```bash
curl -X POST http://localhost:3000/upload/avatar \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "image": "<base64-encoded-image>",
    "contentType": "image/jpeg"
  }'
```

**Response (200):**
```json
{
  "avatarId": "1e974b8c-7750-44ae-a941-c3f414dcc1d9"
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": {
      "userId": ["userId is required"],
      "contentType": ["Invalid content type. Must be image/jpeg, image/png, image/gif, or image/webp"]
    }
  }
}
```

---

### POST /upload/wear

Upload an apparel item with metadata.

**Request:**
```bash
curl -X POST http://localhost:3000/upload/wear \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "image": "<base64-encoded-image>",
    "contentType": "image/png",
    "metadata": {
      "product_name": "Cool Jacket",
      "brand": "Nike",
      "type": "jacket",
      "price": 199.99,
      "product_url": "https://nike.com/jacket"
    }
  }'
```

**Response (200):**
```json
{
  "wearId": "3ce5e63a-f152-4741-a67c-0780499fdc3b",
  "metadata": {
    "product_name": "Cool Jacket",
    "brand": "Nike",
    "type": "jacket",
    "price": 199.99,
    "product_url": "https://nike.com/jacket"
  },
  "uploadedAt": "2025-12-09T23:54:41.178Z"
}
```

---

## Avatar Management Endpoints

### GET /:userId/avatars

List all avatars for a user.

**Request:**
```bash
curl http://localhost:3000/user123/avatars
```

**Response (200):**
```json
{
  "avatars": [
    {
      "avatarId": "1e974b8c-7750-44ae-a941-c3f414dcc1d9",
      "uploadedAt": "2025-12-09T23:54:23.228Z"
    }
  ]
}
```

---

### DELETE /:userId/avatars/:avatarId

Delete an avatar.

**Request:**
```bash
curl -X DELETE http://localhost:3000/user123/avatars/1e974b8c-7750-44ae-a941-c3f414dcc1d9
```

**Response (200):**
```json
{
  "success": true
}
```

---

## Wardrobe Management Endpoints

### GET /:userId/wardrobe

List all wardrobe items for a user.

**Request:**
```bash
curl http://localhost:3000/user123/wardrobe
```

**Response (200):**
```json
{
  "items": [
    {
      "wearId": "3ce5e63a-f152-4741-a67c-0780499fdc3b",
      "metadata": {
        "product_name": "Cool Jacket",
        "brand": "Nike",
        "type": "jacket",
        "price": 199.99,
        "product_url": "https://nike.com/jacket"
      },
      "uploadedAt": "2025-12-09T23:54:41.178Z"
    }
  ]
}
```

---

### DELETE /:userId/wardrobe/:wearId

Delete a wardrobe item.

**Request:**
```bash
curl -X DELETE http://localhost:3000/user123/wardrobe/3ce5e63a-f152-4741-a67c-0780499fdc3b
```

**Response (200):**
```json
{
  "success": true
}
```

---

## Generation Endpoint

### POST /generate

Generate an AI outfit visualization.

**Request:**
```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "avatarId": "1e974b8c-7750-44ae-a941-c3f414dcc1d9",
    "wearIds": ["3ce5e63a-f152-4741-a67c-0780499fdc3b"],
    "prompt": "casual style"
  }'
```

**Response (200):**
```json
{
  "generationId": "ef8920ef-a00e-43d3-832b-536adb717d9b",
  "imageUrl": "https://placeholder.fitmirror.dev/generated/b67668b3-e0c7-4d8c-a2c3-db55e85954f3.png",
  "generatedAt": "2025-12-09T23:54:51.089Z"
}
```

---

## Testing with Postman/Insomnia

1. Import requests using the curl commands above
2. Set base URL to `http://localhost:3000`
3. Start the dev server: `npm run dev` in the `functions/` directory
4. Test each endpoint

## Running Locally

```bash
cd functions
npm install
npm run dev
```

The server will start on `http://localhost:3000`.
