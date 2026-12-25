# Security Specification — EduTrack AI Firestore Rules

## 1. Data Invariants
1. Every document under `/users/{userId}` and its subcollections belongs exclusively to `request.auth.uid == userId`.
2. User profile documents contain PII (`email`) and are never readable or listable by any other user.
3. `role` on `/users/{userId}` is always `"owner"` and immutable after creation (zero privilege escalation).
4. `ownerId`, `uid`, `id`, `batchId`, and `createdAt` are immutable after creation.
5. `createdAt` on create and `updatedAt` on create/update must strictly equal `request.time`.
6. Every document ID matches `^[a-zA-Z0-9_\-]+$` with length `<= 128`.
7. `ConsentRecord.consents` must satisfy `0 <= consents <= students <= 500`.
8. `ConsentRecord` creation requires the referenced batch document to exist under the same user.
9. `SessionReport.attention` must be a non-empty list of at most 2000 elements, with `startMinute` in `[0, 1439]`, `intervalSeconds` in `[1, 600]`, and `date` matching `^[0-9]{4}-[0-9]{2}-[0-9]{2}$`.
10. `SessionReport` documents are immutable after creation (only owner deletion is permitted for Purge Memory / report removal).
11. `AuditEvent` documents are strictly append-only (no client update or delete).
12. All write operations require `request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Cross-user profile read**: User B attempts `get /users/userA`.
2. **Role escalation on create**: User A creates `/users/userA` with `{ role: "admin" }`.
3. **Shadow field injection**: User A creates `/users/userA/batches/b1` with extra field `{ isVerified: true }`.
4. **Owner spoofing**: User A creates `/users/userA/batches/b1` with `{ ownerId: "userB" }`.
5. **Unverified email write**: Unverified user writes `/users/userA/batches/b1`.
6. **ID poisoning**: User A creates `/users/userA/batches/` with 200-char ID or invalid chars (`"b1$bad"`).
7. **Timestamp forgery**: User A creates `/users/userA/batches/b1` with client `createdAt: "2020-01-01T00:00:00Z"`.
8. **Invalid consent bounds**: User A creates `/users/userA/consents/b1` with `{ students: 10, consents: 25 }`.
9. **Orphaned consent**: User A creates `/users/userA/consents/missing-batch` where no batch doc exists.
10. **Session array overflow / bad date**: User A creates `/users/userA/sessions/s1` with `attention.length === 2001` or `date: "not-a-date"`.
11. **Session tampering**: User A attempts `update /users/userA/sessions/s1` to alter attention readings.
12. **Audit log erasure**: User A attempts `update` or `delete /users/userA/audit/ev1`.

## 3. Relationship Map
- Master root: `/users/{userId}` (`uid == request.auth.uid`).
- Subcollections: `batches`, `consents`, `sessions`, `privacy`, `audit` — all gated by `isOwner(userId)` + parent existence check on writes.
