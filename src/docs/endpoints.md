# API Endpoints Documentation

## Authentication

### Register User
- **Endpoint:** `POST /api/register`
- **Description:** Register a new user.
- **Request Body:**
  ```json
  {
    "name": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Responses:**
  - `200`: User registered successfully.
  - `400`: Invalid input.

### Login User
- **Endpoint:** `POST /api/login`
- **Description:** Authenticate a user and return a token.
- **Request Body:**
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Responses:**
  - `200`: Login successful.
  - `401`: Unauthorized.

## User Management

### Get User Details
- **Endpoint:** `GET /api/user/:id`
- **Description:** Retrieve user details by user ID.
- **Responses:**
  - `200`: User details retrieved successfully.
  - `404`: User not found.

### Update User Details
- **Endpoint:** `PUT /api/user/:id`
- **Description:** Update user details by user ID.
- **Request Body:**
  ```json
  {
    "name": "string",
    "skill_level": "string",
    "location": "string",
    "profile_visibility": "boolean"
  }
  ```
- **Responses:**
  - `200`: User details updated successfully.
  - `400`: Invalid input.
  - `404`: User not found.

## Matchmaking

### Get Matchmaking Results
- **Endpoint:** `GET /api/matchmaking`
- **Description:** Retrieve matchmaking results.
- **Responses:**
  - `200`: Matchmaking results fetched successfully.
  - `204`: No matches found.

## Events

### Create Event
- **Endpoint:** `POST /api/events`
- **Description:** Create a new event.
- **Request Body:**
  ```json
  {
    "organizer_id": "integer",
    "event_name": "string",
    "event_date": "string",
    "location": "string",
    "description": "string"
  }
  ```
- **Responses:**
  - `201`: Event created successfully.
  - `400`: Invalid input.

### Get Event Details
- **Endpoint:** `GET /api/events/:id`
- **Description:** Retrieve event details by event ID.
- **Responses:**
  - `200`: Event details retrieved successfully.
  - `404`: Event not found.

### Update Event
- **Endpoint:** `PUT /api/events/:id`
- **Description:** Update event details by event ID.
- **Request Body:**
  ```json
  {
    "event_name": "string",
    "event_date": "string",
    "location": "string",
    "description": "string"
  }
  ```
- **Responses:**
  - `200`: Event updated successfully.
  - `400`: Invalid input.
  - `404`: Event not found.

### Delete Event
- **Endpoint:** `DELETE /api/events/:id`
- **Description:** Delete an event by ID.
- **Responses:**
  - `204`: Event deleted successfully.
  - `404`: Event not found.

## Forums

### Get Forum Posts
- **Endpoint:** `GET /api/forums`
- **Description:** Retrieve a list of forum posts.
- **Responses:**
  - `200`: Forum posts retrieved successfully.

### Create Forum Post
- **Endpoint:** `POST /api/forums`
- **Description:** Create a new forum post.
- **Request Body:**
  ```json
  {
    "user_id": "integer",
    "post_content": "string"
  }
  ```
- **Responses:**
  - `201`: Forum post created successfully.
  - `400`: Invalid input.

### Get Forum Post
- **Endpoint:** `GET /api/forums/:id`
- **Description:** Retrieve a forum post by ID.
- **Responses:**
  - `200`: Forum post retrieved successfully.
  - `404`: Forum post not found.

### Update Forum Post
- **Endpoint:** `PUT /api/forums/:id`
- **Description:** Update a forum post by ID.
- **Request Body:**
  ```json
  {
    "post_content": "string"
  }
  ```
- **Responses:**
  - `200`: Forum post updated successfully.
  - `400`: Invalid input.
  - `404`: Forum post not found.

### Delete Forum Post
- **Endpoint:** `DELETE /api/forums/:id`
- **Description:** Delete a forum post by ID.
- **Responses:**
  - `204`: Forum post deleted successfully.
  - `404`: Forum post not found.

## Calendar Integration

### Integrate Calendar
- **Endpoint:** `POST /api/calendar/integrate`
- **Description:** Integrate a user's calendar.
- **Request Body:**
  ```json
  {
    "calendar_type": "string",
    "integration_token": "string"
  }
  ```
- **Responses:**
  - `200`: Calendar integrated successfully.
  - `400`: Invalid input.

### Get Calendar Events
- **Endpoint:** `GET /api/calendar/events`
- **Description:** Retrieve calendar events.
- **Responses:**
  - `200`: Calendar events retrieved successfully.
  - `204`: No events found.