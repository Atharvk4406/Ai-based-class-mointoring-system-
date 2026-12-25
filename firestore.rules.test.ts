// Verification test matrix documenting the Dirty Dozen security rule payloads.
// Execute against the Firestore Rules Emulator when @firebase/rules-unit-testing is configured.
import { describe, expect, it } from "vitest";

export const dirtyDozenCases = [
  { id: 1, name: "Cross-user profile read", op: "get", path: "users/userA", actor: "userB", expected: "PERMISSION_DENIED" },
  { id: 2, name: "Role escalation on create", op: "create", path: "users/userA", payload: { role: "admin" }, expected: "PERMISSION_DENIED" },
  { id: 3, name: "Shadow field injection on batch", op: "create", path: "users/userA/batches/b1", payload: { isVerified: true }, expected: "PERMISSION_DENIED" },
  { id: 4, name: "Owner spoofing on batch", op: "create", path: "users/userA/batches/b1", payload: { ownerId: "userB" }, expected: "PERMISSION_DENIED" },
  { id: 5, name: "Unverified email write", op: "create", path: "users/userA/batches/b1", emailVerified: false, expected: "PERMISSION_DENIED" },
  { id: 6, name: "ID poisoning on batch path", op: "create", path: "users/userA/batches/b1$bad", expected: "PERMISSION_DENIED" },
  { id: 7, name: "Timestamp forgery on batch", op: "create", path: "users/userA/batches/b1", payload: { createdAt: "2020-01-01T00:00:00Z" }, expected: "PERMISSION_DENIED" },
  { id: 8, name: "Invalid consent bounds", op: "create", path: "users/userA/consents/b1", payload: { students: 10, consents: 25 }, expected: "PERMISSION_DENIED" },
  { id: 9, name: "Orphaned consent without batch", op: "create", path: "users/userA/consents/missing-batch", expected: "PERMISSION_DENIED" },
  { id: 10, name: "Session attention overflow / bad date", op: "create", path: "users/userA/sessions/s1", payload: { date: "not-a-date", attentionLength: 2001 }, expected: "PERMISSION_DENIED" },
  { id: 11, name: "Session report tampering", op: "update", path: "users/userA/sessions/s1", expected: "PERMISSION_DENIED" },
  { id: 12, name: "Audit log mutation or deletion", op: "delete", path: "users/userA/audit/ev1", expected: "PERMISSION_DENIED" },
] as const;

describe("Firestore security specification", () => {
  it("defines all 12 Dirty Dozen denial scenarios", () => {
    expect(dirtyDozenCases).toHaveLength(12);
    expect(dirtyDozenCases.every((c) => c.expected === "PERMISSION_DENIED")).toBe(true);
  });
});
