import { describe, expect, it } from "vitest";
import { getTableName } from "drizzle-orm";
import * as owned from "../owned";

describe("./db export", () => {
  it("exports only the candidate_contacts table", () => {
    expect(Object.keys(owned)).toEqual(["candidateContacts"]);
    expect(getTableName(owned.candidateContacts)).toBe("candidate_contacts");
  });
});
