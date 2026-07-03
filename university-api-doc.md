# University & Team Registration APIs Documentation

This document describes the API endpoints for managing university details and team registrations for university-level hackathons.

---

## 1. Get University Details by ID

Retrieves details for a specific partner university.

- **URL:** `/api/hackathon/university/:id`
- **Method:** `GET`
- **Auth Required:** No (Public endpoint)
- **URL Params:**
  - `id` (string, required): MongoDB ObjectId of the university.

### Responses

#### `200 OK` (Success)
```json
{
  "success": true,
  "message": "University details retrieved successfully",
  "data": {
    "id": "651a2b3c4d5e6f7a8b9c0d1e",
    "name": "Stanford University",
    "logo": "https://nitrocloud-wekan-chatgpt-apps-prod.s3.us-east-2.amazonaws.com/universities/logos/651a2b3c4d5e6f7a8b9c0d1e/1783078933271.png",
    "date": "Oct 12-14, 2026",
    "createdAt": "2026-07-03T10:00:00.000Z",
    "updatedAt": "2026-07-03T10:00:00.000Z"
  }
}
```

#### `404 Not Found`
Returned if the university ID does not match any active university.
```json
{
  "statusCode": 404,
  "message": "University not found.",
  "error": "Not Found"
}
```

---

## 2. Get All Universities

Retrieves the list of all registered partner universities.

- **URL:** `/api/hackathon/universities`
- **Method:** `GET`
- **Auth Required:** No (Public endpoint)

### Responses

#### `200 OK` (Success)
```json
{
  "success": true,
  "message": "Universities retrieved successfully",
  "data": [
    {
      "id": "651a2b3c4d5e6f7a8b9c0d1e",
      "name": "Stanford University",
      "logo": "https://nitrocloud-wekan-chatgpt-apps-prod.s3.us-east-2.amazonaws.com/universities/logos/651a2b3c4d5e6f7a8b9c0d1e/1783078933271.png",
      "date": "Oct 12-14, 2026",
      "createdAt": "2026-07-03T10:00:00.000Z",
      "updatedAt": "2026-07-03T10:00:00.000Z"
    }
  ]
}
```

---

## 3. Register Team Endpoint

Registers a team for a specific university's hackathon and sends confirmation emails to all participants.

- **URL:** `/api/hackathon/university/register-team`
- **Method:** `POST`
- **Auth Required:** No (Public endpoint)
- **Headers:**
  - `Content-Type: application/json`

### Request Body

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `universityId` | `string` | **Yes** | Valid MongoDB ObjectId of the partner university. |
| `teamName` | `string` | **Yes** | Name of the participating team (max 100 characters). |
| `teamLeaderEmail` | `string` | **Yes** | Email of the designated team leader. |
| `teamLeaderName` | `string` | **Yes** | Name of the team leader (max 100 characters). |
| `participants` | `string[]` | **Yes** | Array of participant emails. Must contain at least 4 emails and **must include the team leader's email**. |

#### Example Request Body

```json
{
  "universityId": "651a2b3c4d5e6f7a8b9c0d1e",
  "teamName": "The Byte Builders",
  "teamLeaderEmail": "leader@university.edu",
  "teamLeaderName": "Alice Vance",
  "participants": [
    "leader@university.edu",
    "member1@university.edu",
    "member2@university.edu",
    "member3@university.edu"
  ]
}
```

---

### Responses

#### `201 Created` (Success)
Returned when the team is registered successfully. An email is sent to every participant in the list.

```json
{
  "success": true,
  "message": "Team registered successfully. Confirmation emails sent to participants.",
  "data": {
    "universityId": "651a2b3c4d5e6f7a8b9c0d1e",
    "teamName": "The Byte Builders",
    "teamLeaderEmail": "leader@university.edu",
    "teamLeaderName": "Alice Vance",
    "participants": [
      "leader@university.edu",
      "member1@university.edu",
      "member2@university.edu",
      "member3@university.edu"
    ],
    "id": "651b3c4d5e6f7a8b9c0d1e2f",
    "createdAt": "2026-07-03T10:15:30.000Z",
    "updatedAt": "2026-07-03T10:15:30.000Z"
  }
}
```

#### `400 Bad Request` (Validation / Business Logic Errors)
Returned in the following scenarios:
1. Invalid fields (e.g. invalid email formats, missing required fields).
2. The `teamLeaderEmail` is not included in the `participants` array.
3. One or more participant emails are already registered in another team at the specified university.
4. The team has fewer than 4 participants.

##### Example: Leader Not in Participants List
```json
{
  "statusCode": 400,
  "message": "Team leader email must be included in the participants list.",
  "error": "Bad Request"
}
```

##### Example: Participant Already Registered
```json
{
  "statusCode": 400,
  "message": "The following email(s) are already registered in a team for this university: member1@university.edu",
  "error": "Bad Request"
}
```

#### `404 Not Found` (University Not Found)
Returned if the `universityId` provided does not match any active university in the database.

```json
{
  "statusCode": 404,
  "message": "University not found.",
  "error": "Not Found"
}
```
