import { Effect, Layer, ManagedRuntime } from "effect";
import { TRPCError } from "@trpc/server";
import type { AppError } from "./errors";

// ============================================================================
// Edge Runtime
// ============================================================================

// Base layer - empty for now, will include ConfigService, DatabaseService, etc.
const BaseLayer = Layer.empty;

// Edge runtime optimized for Cloudflare Workers
export const EdgeRuntime = ManagedRuntime.make(BaseLayer);

// ============================================================================
// TRPC Error Mapping
// ============================================================================

const mapErrorToTRPCCode = (error: AppError): TRPCError["code"] => {
  switch (error._tag) {
    case "NotFoundError":
      return "NOT_FOUND";
    case "ValidationError":
      return "BAD_REQUEST";
    case "UnauthorizedError":
      return "UNAUTHORIZED";
    case "InternalError":
      return "INTERNAL_SERVER_ERROR";
  }
};

// ============================================================================
// Effect Runners
// ============================================================================

/**
 * Runs an Effect and maps errors to TRPCError.
 * Use this in tRPC procedures to execute effectful business logic.
 */
export const runTRPC = <A>(
  effect: Effect.Effect<A, AppError, never>
): Promise<A> =>
  EdgeRuntime.runPromise(
    effect.pipe(
      Effect.catchAll((error) =>
        Effect.fail(
          new TRPCError({
            code: mapErrorToTRPCCode(error),
            message: error.message,
          })
        )
      )
    )
  );

/**
 * Runs an Effect that cannot fail.
 * Use for infallible operations.
 */
export const runTRPCSync = <A>(
  effect: Effect.Effect<A, never, never>
): Promise<A> => EdgeRuntime.runPromise(effect);
