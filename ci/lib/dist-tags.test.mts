import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getObsoleteDistTags } from "./dist-tags.mts";

describe("getObsoleteDistTags", () => {
  it("returns the dist-tags without a branch", () => {
    assert.deepEqual(
      getObsoleteDistTags(
        ["latest", "ghi-1-description", "ghi-234", "ghi-234-description", "ghi-234-other", "ghi-5"],
        ["master", "#234-Description", "#5"],
      ),
      ["ghi-1-description", "ghi-234", "ghi-234-other"],
    );
  });

  it("ignores dist-tags that do not belong to a branch release", () => {
    assert.deepEqual(getObsoleteDistTags(["latest", "next", "beta"], []), []);
  });
});
