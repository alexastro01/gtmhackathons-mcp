import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import {
  fetchOpenHackathons,
  filterByStackPolicy,
  getPlatformComparison,
  summarizePrizesAndFees,
} from "../dist/client.js";

test("compiled CLI entrypoint exists", () => {
  assert.equal(existsSync(new URL("../dist/index.js", import.meta.url)), true);
});

test("fetches live events from gtmhackathons.com and summarizes prizes/stacks", async () => {
  const data = await fetchOpenHackathons({});
  assert.ok(Array.isArray(data.events));
  assert.ok(data.events.length >= 1, "expected at least one open event from live API");

  const summary = summarizePrizesAndFees(data);
  assert.equal(summary.total_open_contests, data.events.length);
  assert.equal(summary.guides.prizes, "https://gtmhackathons.com/prizes");

  const openOrFlexible = [
    ...filterByStackPolicy(data.events, "open"),
    ...filterByStackPolicy(data.events, "flexible"),
  ];
  assert.ok(openOrFlexible.length >= 1, "expected open or flexible stack events");

  const comparison = getPlatformComparison("devpost");
  assert.equal(comparison.platforms.length, 1);
  assert.equal(comparison.platforms[0].id, "devpost");
});
