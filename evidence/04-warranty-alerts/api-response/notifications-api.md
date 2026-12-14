# Warranty Alerts API Evidence

## GET /api/notifications
- **Authentication:** Required (Bearer JWT)
- **Behavior:** Calls generateNotifications(userId) first (creates expiring_30 / expiring_7 / expired notifications as applicable), then returns all notifications for the user, newest first, with productName populated.
- **There is no expiring_15 type.** Milestones implemented: 30 days, 7 days, expired.

### Success Response (200) — shape based on notificationController.js
```json
{
  "success": true,
  "notifications": [
    {
      "_id": "...",
      "userId": "...",
      "productId": { "_id": "...", "productName": "..." },
      "title": "Warranty expires soon",
      "message": "<Product> expires in N days.",
      "notificationType": "expiring_30",
      "isRead": false,
      "eventKey": "<productId>:expiring_30",
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

## PATCH /api/notifications/:id/read
- Sets isRead=true on the caller's notification; 404 if not owned/found.

## PATCH /api/notifications/read-all
- Marks all of the caller's unread notifications as read.

## Generation Logic (notificationService.js)
- Expired → type `expired`, title "Warranty expired"
- remainingDays <= 7 → type `expiring_7`, title "Warranty expires within 7 days"
- remainingDays <= 30 → type `expiring_30`, title "Warranty expires soon"
- Duplicate prevention: upsert on { userId, eventKey } with $setOnInsert; unique index in Notification.js.

## Capture Instructions
Run the app, open /notifications, and record actual responses here via browser devtools or Thunder Client. Replace the illustrative shape above with a captured, sanitized response. Never include JWTs.