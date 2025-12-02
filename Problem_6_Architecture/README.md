# README.md: Scoreboard Service API

## 1. Overview

This document specifies the backend module for the **Scoreboard Service**. This service is responsible for processing user score updates, maintaining a persistent leaderboard, and providing real-time updates of the top 10 scores to all connected clients.

The core requirements are:
* **Security:** All score updates must be authenticated to prevent malicious requests.
* **Real-time:** The top 10 scoreboard on the website must update "live" for all users without requiring a page refresh.
* **Scalability:** The system should be designed to handle a high volume of score updates.

## 2. API Specification

### Authentication
All endpoints that modify data (e.g., updating a score) **must** be protected and require a valid **JSON Web Token (JWT)**.

* **Method:** The client must send the token in the request header.
* **Header:** `Authorization: Bearer <your_jwt_token>`
* The server must validate this token. The **`user_id`** must be extracted *from the token payload*, not from the request body, to ensure the user can only update their own score.

---

### Endpoints

#### `POST /api/v1/scores/increment`

Dispatched by the client application when a user completes the designated action. This endpoint increments the authenticated user's score by a fixed, server-defined amount (e.g., +10 points).

* **Protection:** **Authenticated**
* **Request Body:** (Empty)
    ```json
    {}
    ```
* **Success Response (200 OK):**
    Returns the user's new, updated score.
    ```json
    {
      "user_id": "u-123xyz",
      "new_score": 150
    }
    ```
* **Error Response (401 Unauthorized):**
    ```json
    {
      "error": "Invalid or missing authentication token."
    }
    ```
* **Error Response (429 Too Many Requests):**
    (See "Additional Comments" on Rate Limiting)
    ```json
    {
      "error": "Score update limit exceeded. Please try again later."
    }
    ```

#### `GET /api/v1/scores/top10`

Retrieves the current top 10 list. This is intended for the initial page load of the scoreboard, before the WebSocket connection takes over for live updates.

* **Protection:** **Public**
* **Request Body:** (None)
* **Success Response (200 OK):**
    Returns an array of user score objects, sorted descending by score.
    ```json
    [
      {
        "user_id": "u-abc987",
        "username": "PlayerOne",
        "score": 950
      },
      {
        "user_id": "u-def654",
        "username": "Rival",
        "score": 920
      },
      // ... up to 10 users
    ]
    ```

---

## 3. 🌐 Live Update Mechanism (WebSockets)

To meet the "live update" requirement, the server will host a WebSocket endpoint. All clients viewing the scoreboard must connect to this endpoint on page load.

When any user's score is updated (via the `POST` endpoint), the server will re-calculate the top 10 list. If the list has changed, the server will **broadcast** the new top 10 list to **all** connected WebSocket clients.

* **WebSocket Endpoint:** `wss://api.yourdomain.com/ws/scoreboard`
* **Client Action:** Client connects to this endpoint on page load.
* **Server Action:** On a successful `POST /scores/increment` that results in a change to the top 10:
    1.  Query the database for the new top 10.
    2.  Serialize the list to JSON.
    3.  Broadcast the message below to all connected clients.

### Server-to-Client Message

This is the only message the server sends. The client should listen for this event.

* **Event Name:** `TOP_10_UPDATED`
* **Payload:** (The exact same format as the `GET /api/v1/scores/top10` endpoint)
    ```json
    {
      "event": "TOP_10_UPDATED",
      "payload": [
        {
          "user_id": "u-123xyz",
          "username": "NewTopPlayer",
          "score": 960
        },
        {
          "user_id": "u-abc987",
          "username": "PlayerOne",
          "score": 950
        },
        // ... up to 10 users
      ]
    }
    ```

---

## 4. Execution Flow Diagram

This diagram illustrates the full flow, from a user (Client A) updating their score to another user (Client B) seeing the live update.

```mermaid
sequenceDiagram
    participant Client_A as [Client A (Updater)]
    participant Client_B as [Client B (Observer)]
    participant API_Server as [Backend API / WebSocket Host]
    participant Database

    Note over Client_A, Client_B: Both clients are connected via WebSocket

    %% Step 1: Client A completes an action and updates score
    Client_A->>API_Server: 1. POST /api/v1/scores/increment (Auth: Token)
    
    %% Step 2: Server processes the update
    API_Server->>API_Server: 2. Validate JWT, get user_id
    API_Server->>Database: 3. UPDATE scores SET score = score + N WHERE user_id = ?
    Database-->>API_Server: 4. Update OK

    %% Step 3: Server sends HTTP response to Client A
    API_Server-->>Client_A: 5. 200 OK ({"new_score": 150})

    %% Step 4: Server queries for new top 10 and broadcasts
    API_Server->>Database: 6. SELECT * FROM users ORDER BY score DESC LIMIT 10
    Database-->>API_Server: 7. [New Top 10 List]
    
    API_Server->>API_Server: 8. Check if Top 10 has changed
    
    Note over API_Server: Assuming the list changed...
    
    %% Step 5: Broadcast to ALL connected clients
    API_Server-->>Client_A: 9. [WS] {"event": "TOP_10_UPDATED", "payload": [...]}
    API_Server-->>Client_B: 9. [WS] {"event": "TOP_10_UPDATED", "payload": [...]}

    %% Step 6: Clients update their UI
    Client_A->>Client_A: 10. Update UI with new list
    Client_B->>Client_B: 10. Update UI with new list