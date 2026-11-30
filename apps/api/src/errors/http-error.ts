/** An expected application error carrying an HTTP status and stable error code for the central error handler. */
export class HttpError extends Error {
  /** Attaches the response status, error code, and readable message to the error. */
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}
