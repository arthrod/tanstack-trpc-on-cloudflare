/**
 * Application error types for Effect programs.
 * All errors have a _tag for discriminated union pattern matching.
 */

export class NotFoundError {
  readonly _tag = "NotFoundError";
  constructor(readonly message: string) {}
}

export class ValidationError {
  readonly _tag = "ValidationError";
  constructor(readonly message: string) {}
}

export class UnauthorizedError {
  readonly _tag = "UnauthorizedError";
  constructor(readonly message: string) {}
}

export class InternalError {
  readonly _tag = "InternalError";
  constructor(readonly message: string) {}
}

export type AppError =
  | NotFoundError
  | ValidationError
  | UnauthorizedError
  | InternalError;
