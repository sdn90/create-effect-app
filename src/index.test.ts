import { assert, describe, it } from "@effect/vitest";
import { Effect } from "effect";
import { EmptyName, greet } from "./index.ts";

describe("greet", () => {
  it.effect("greets a trimmed name", () =>
    Effect.gen(function* () {
      assert.strictEqual(yield* greet("  Ada "), "Hello, Ada!");
    }),
  );

  it.effect("fails with EmptyName for a blank name", () =>
    Effect.gen(function* () {
      const error = yield* Effect.flip(greet("   "));
      assert.instanceOf(error, EmptyName);
    }),
  );
});
