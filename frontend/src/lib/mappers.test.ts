import { describe, expect, it } from "vitest";

import { mapProject } from "./mappers";

describe("mappers", () => {
  it("maps project ids", () => {
    const result = mapProject({
      _id: "abc",
      workspace_id: "ws",
      key: "PH",
      name: "ProofHub",
      lead_id: "user",
    });

    expect(result.id).toBe("abc");
    expect(result.key).toBe("PH");
  });
});
