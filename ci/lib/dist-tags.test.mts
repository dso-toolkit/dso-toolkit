import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getObsoleteDistTags, getOfficialDistTag } from "./dist-tags.mts";

describe("getOfficialDistTag", () => {
  it("uses latest for a version higher than latest", () => {
    for (const version of ["88.1.1", "88.2.0", "89.0.0", "100.0.0"]) {
      assert.equal(getOfficialDistTag(version, "88.1.0"), "latest");
    }
  });

  it("uses latest for the version that already is latest", () => {
    assert.equal(getOfficialDistTag("88.1.0", "88.1.0"), "latest");
  });

  it("uses maintenance-release for a version lower than latest", () => {
    for (const version of ["88.1.1", "88.2.0", "9.10.10", "89.0.9"]) {
      assert.equal(getOfficialDistTag(version, "89.1.0"), "maintenance-release");
    }
  });

  it("rejects a version that is not an official release", () => {
    assert.throws(() => getOfficialDistTag("88.1.0-ghi-2345.0", "88.1.0"), /not the version of an official release/);
    assert.throws(() => getOfficialDistTag("88.1.0", "88.1.0-ghi-2345.0"), /not the version of an official release/);
  });
});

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

  it("returns the dist-tag of a maintenance release", () => {
    assert.deepEqual(getObsoleteDistTags(["latest", "maintenance-release"], ["master"]), ["maintenance-release"]);
  });

  it("ignores other dist-tags", () => {
    assert.deepEqual(getObsoleteDistTags(["latest", "next"], []), []);
  });
});
