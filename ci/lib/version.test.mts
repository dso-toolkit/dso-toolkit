import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getBranchReleaseVersion, getOfficialVersion } from "./version.mts";

describe("getOfficialVersion", () => {
  it("uses the version in the tag", () => {
    assert.equal(getOfficialVersion("v67.0.0"), "67.0.0");
  });

  it("rejects a tag that is not an official release", () => {
    for (const tag of ["67.0.0", "v67.0", "v67.0.0-ghi-2345.0", "v67.0.0-pre.0"]) {
      assert.throws(() => getOfficialVersion(tag), /is not an official release/);
    }
  });
});

describe("getBranchReleaseVersion", () => {
  it("consists of the official release, the issue number and the run number", () => {
    assert.equal(getBranchReleaseVersion("#2345-description", "67.0.0", "12"), "67.0.0-ghi-2345.12");
    assert.equal(getBranchReleaseVersion("#2345", "67.0.0", "13"), "67.0.0-ghi-2345.13");
  });

  it("rejects a branch without an issue number", () => {
    for (const branchName of ["master", "test", "2345-description", "#description", "#2345description"]) {
      assert.throws(() => getBranchReleaseVersion(branchName, "67.0.0", "12"), /does not start with an issue number/);
    }
  });

  it("rejects a package version that is not an official release", () => {
    assert.throws(
      () => getBranchReleaseVersion("#2345-description", "67.0.0-ghi-2345.0", "12"),
      /not the version of an official/,
    );
  });
});
