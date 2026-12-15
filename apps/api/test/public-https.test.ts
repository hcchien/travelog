import { describe, expect, it, vi } from "vitest";
import { createPinnedLookup, isPublicAddress } from "../src/lib/public-https.js";

describe("metadata DNS pinning", () => {
  it.each([
    { address: "93.184.216.34", family: 4 },
    { address: "2606:4700::6812:1a78", family: 6 },
  ])("returns an address list for autoSelectFamily ($family)", (pinned) => {
    const callback = vi.fn();
    createPinnedLookup(pinned)("client.example", { all: true }, callback);
    expect(callback).toHaveBeenCalledWith(null, [pinned]);
  });

  it("supports the single-address callback without another DNS lookup", () => {
    const callback = vi.fn();
    createPinnedLookup({ address: "93.184.216.34", family: 4 })(
      "client.example",
      {},
      callback,
    );
    expect(callback).toHaveBeenCalledWith(null, "93.184.216.34", 4);
  });

  it.each(["127.0.0.1", "10.0.0.1", "169.254.169.254", "::1", "::ffff:127.0.0.1"])(
    "continues rejecting non-public metadata addresses: %s",
    (address) => expect(isPublicAddress(address)).toBe(false),
  );
});
