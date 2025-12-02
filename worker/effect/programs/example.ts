import { Effect } from "effect";
import { NotFoundError } from "../errors";

/**
 * Greets a user by name.
 * Infallible - always succeeds.
 */
export const greet = (name: string) =>
  Effect.succeed({ greeting: `Hello, ${name}!` });

/**
 * Retrieves an item by ID.
 * Fails with NotFoundError if item doesn't exist.
 */
export const getItem = (id: string) =>
  Effect.gen(function* () {
    // Simulate lookup - fails for "404"
    if (id === "404") {
      return yield* Effect.fail(new NotFoundError(`Item ${id} not found`));
    }
    return { id, name: `Item ${id}`, price: 100 };
  });
