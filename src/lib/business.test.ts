import { describe, expect, it } from "vitest";
import { missingBusinessDetails } from "./business";

describe("the owner's details that stop a production build", () => {
  it("names what is missing, counting blank space as missing", () => {
    expect(missingBusinessDetails({ legalName: "", address: "  " })).toEqual(["legalName", "address"]);
  });
  it("is satisfied once both are given", () => {
    expect(missingBusinessDetails({ legalName: "A Person", address: "1 Street" })).toEqual([]);
  });
});
