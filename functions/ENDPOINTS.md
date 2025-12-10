# FitMirror API - REST Endpoints

Base URL: `http://localhost:3000`

---

## Health Check

```bash
curl http://localhost:3000/health
```

---

## Upload Endpoints

### 1. Upload Avatar
`POST /upload/avatar`

```bash
curl -X POST http://localhost:3000/upload/avatar \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "image": "base64encodedimage",
    "contentType": "image/jpeg"
  }'
```

### 2. Upload Wear/Apparel
`POST /upload/wear`

```bash
curl -X POST http://localhost:3000/upload/wear \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "image": "base64jacketimage",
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

---

## Avatar Management

### 3. List User Avatars
`GET /:userId/avatars`

```bash
curl http://localhost:3000/user123/avatars
```

### 4. Delete Avatar
`DELETE /:userId/avatars/:avatarId`

```bash
curl -X DELETE http://localhost:3000/user123/avatars/YOUR_AVATAR_ID_HERE
```

---

## Wardrobe Management

### 5. List User Wardrobe
`GET /:userId/wardrobe`

```bash
curl http://localhost:3000/user123/wardrobe
```

### 6. Delete Wardrobe Item
`DELETE /:userId/wardrobe/:wearId`

```bash
curl -X DELETE http://localhost:3000/user123/wardrobe/YOUR_WEAR_ID_HERE
```

---

## AI Generation

### 7. Generate Outfit
`POST /generate`

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "avatarId": "YOUR_AVATAR_ID_HERE",
    "wearIds": ["YOUR_WEAR_ID_HERE"],
    "prompt": "casual summer style"
  }'
```

---

## Testing Validation Errors

### Invalid Avatar Upload (missing fields)
```bash
curl -X POST http://localhost:3000/upload/avatar \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "",
    "image": "test",
    "contentType": "invalid"
  }'
```

### Invalid Wear Upload (missing metadata)
```bash
curl -X POST http://localhost:3000/upload/wear \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "image": "test",
    "contentType": "image/jpeg",
    "metadata": {
      "product_name": ""
    }
  }'
```

---

## Quick Test Flow

Run these in order to test the full flow:

```bash
# 1. Health check
curl http://localhost:3000/health

# 2. Upload an avatar
curl -X POST http://localhost:3000/upload/avatar \
  -H "Content-Type: application/json" \
  -d '{"userId":"testuser","image":"base64image","contentType":"image/jpeg"}'

# 3. List avatars (copy the avatarId from step 2)
curl http://localhost:3000/testuser/avatars

# 4. Upload a wear item
curl -X POST http://localhost:3000/upload/wear \
  -H "Content-Type: application/json" \
  -d '{"userId":"testuser","image":"base64shirt","contentType":"image/png","metadata":{"product_name":"Blue Shirt","brand":"Zara","type":"shirt"}}'

# 5. List wardrobe (copy the wearId from step 4)
curl http://localhost:3000/testuser/wardrobe

# 6. Generate outfit (replace IDs with actual values from steps 2 & 4)
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"userId":"testuser","avatarId":"AVATAR_ID","wearIds":["WEAR_ID"],"prompt":"business casual"}'
```
