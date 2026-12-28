import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getBranchDeployPath, normalizeBranchName } from "./branch-name.mts";

describe("normalizeBranchName", () => {
  it("only replaces # at the start with ghi-", () => {
    assert.equal(normalizeBranchName("#2345-revert-#1234"), "ghi-2345-revert-1234");
    assert.equal(normalizeBranchName("archive/#2345-some-description"), "archive-2345-some-description");
    assert.equal(normalizeBranchName("#2345-some-description"), "ghi-2345-some-description");
    assert.equal(normalizeBranchName("#2345"), "ghi-2345");
  });

  it("only keeps lowercase letters, digits and single dashes", () => {
    assert.equal(normalizeBranchName("#2345-Foto's--kopiëren_(IE)/v1.2"), "ghi-2345-foto-s-kopieren-ie-v1-2");
  });

  it("shortens a long name", () => {
    assert.equal(normalizeBranchName(`#2345-${"a".repeat(200)}`).length, 100);
    assert.equal(normalizeBranchName(`#2345-${"a".repeat(90)}-b`), `ghi-2345-${"a".repeat(90)}`);
  });
});

describe("getBranchDeployPath", () => {
  it("uses the normalized name of a branch", () => {
    assert.equal(getBranchDeployPath("master"), "master");
    assert.equal(getBranchDeployPath("test"), "test");
    assert.equal(getBranchDeployPath("#2345-Some description"), "ghi-2345-some-description");
  });

  it("rejects other branches", () => {
    for (const branchName of ["2345-description", "archive/#2345-description"]) {
      assert.throws(() => getBranchDeployPath(branchName), /does not start with an issue number/);
    }
  });
});
