# Security Specification & Test Protocol

## 1. Data Invariants

1. **Authentication Gate**: Any user attempting to read or modify a profile in `/users/{userId}` must be authenticated, verified, and have `request.auth.uid == userId` (or be an admin).
2. **Profile RBAC Protection**: A standard user cannot elevate their own role to `admin` or modify their `role` field on update.
3. **Inquiry Creation**: Any visitor or signed-in user can submit a new inquiry in `/inquiries/{inquiryId}` with status `pending`. Inquiries must pass strict validation on keys, length limits, and types.
4. **Inquiry Reading**: Users can only read their own inquiries (`resource.data.userId == request.auth.uid`), while authenticated administrators in `/admins/{adminId}` can read and manage all inquiries.
5. **Inquiry Update**: Only administrators can update the status of an inquiry or update notes.
6. **Admin Isolation**: Only existing admins can write to `/admins/{adminId}`. Bootstrapped admin is `ydlok@planasolution.com`.

## 2. The Dirty Dozen Payloads

1. **Ghost Field Injection on User Profile**: Attempting to create a user profile with unmapped field `hacked: true`. Expected: Rejected by strict keys validation.
2. **Self-Role Privilege Escalation**: User trying to set `role: "admin"` on profile creation or update. Expected: Denied unless authorized.
3. **Identity Spoofing on User Profile**: Authenticated user `user-123` trying to write to `/users/user-456`. Expected: Denied (`request.auth.uid != userId`).
4. **Blanket Query Scraping**: Unauthenticated or non-admin user querying all documents in `/inquiries`. Expected: Denied.
5. **PII Exfiltration**: User `user-123` attempting to `get()` an inquiry submitted by `user-456`. Expected: Denied.
6. **Oversized Field Denial-of-Wallet Attack**: Attempting to submit an inquiry with a 1MB payload in `notes`. Expected: Denied by size constraint (`notes.size() <= 1000`).
7. **Status Injection on Creation**: Submitting an inquiry with status set to `resolved` on creation. Expected: Denied (must start as `pending`).
8. **Path Variable Traversal / ID Injection**: Attempting to inject non-alphanumeric special characters or 2KB document ID. Expected: Denied by `isValidId()`.
9. **Tampering with Immutable Creation Timestamps**: Modifying `createdAt` during an inquiry or profile update. Expected: Denied.
10. **Unauthenticated Admin Access**: Non-admin user attempting to read or write to `/admins/{adminId}`. Expected: Denied.
11. **Non-Owner Profile Mutation**: Attempting to update another user's display name. Expected: Denied.
12. **Malicious Empty Payload**: Writing an inquiry missing required fields like `fullName` or `email`. Expected: Denied by `hasAll` and type safety.
