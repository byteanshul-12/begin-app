export const notFound = (req, res) => {
  res.status(404).json({ success: false, message: "Not found." });
};

// Express recognises error handlers by their 4 arguments, so keep `next`.
export const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  // Only expose messages we wrote on purpose; hide internals (DB, Resend, etc.).
  let message =
    err.expose && status < 500 ? err.message : "Something went wrong. Please try again.";
  if (err.type === "entity.parse.failed") message = "Invalid request body.";

  if (status >= 500) {
    console.error(`[${req.method} ${req.originalUrl}]`, err);
  }

  res.status(status).json({ success: false, message });
};
