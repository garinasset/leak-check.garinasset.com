import assert from "node:assert/strict";
import test from "node:test";
import { buildForwardedIpHeaders, getRequestClientIp } from "../lib/network/request-ip.ts";

test("reads only X-Real-IP", () => {
  const headers = new Headers({
    "X-Real-IP": " 203.0.113.10 ",
    "CF-Connecting-IP": "203.0.113.11",
    "X-Forwarded-For": "203.0.113.12",
  });
  assert.equal(getRequestClientIp(headers), "203.0.113.10");
  assert.equal(getRequestClientIp(new Headers({ "X-Forwarded-For": "203.0.113.12" })), "");
});

test("does not use missing, unknown or multiple IP values", () => {
  for (const value of ["", "unknown", "203.0.113.1, 203.0.113.2"]) {
    assert.equal(getRequestClientIp(new Headers({ "X-Real-IP": value })), "");
  }
});

test("forwards only X-Forwarded-For when enabled", () => {
  assert.deepEqual(buildForwardedIpHeaders(" 2001:db8::1 ", true), {
    "X-Forwarded-For": "2001:db8::1",
  });
  assert.deepEqual(buildForwardedIpHeaders("203.0.113.10", false), {});
  assert.deepEqual(buildForwardedIpHeaders(undefined, true), {});
  assert.deepEqual(buildForwardedIpHeaders("203.0.113.1, 203.0.113.2", true), {});
});
