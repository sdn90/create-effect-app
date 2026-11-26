import { Data, Effect } from "effect";

export class EmptyName extends Data.TaggedError("EmptyName") {}

export const greet = Effect.fn("greet")(function* (name: string) {
  const trimmed = name.trim();
  if (trimmed === "") {
    return yield* new EmptyName();
  }
  yield* Effect.log(`greeting ${trimmed}`);
  return `Hello, ${trimmed}!`;
});
