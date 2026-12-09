import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import postRoute from "./routes/post.route.js";
import authRoute from "./routes/auth.route.js";
import onboardingRoute from "./routes/onboarding.route.js";
import { attachUser, requireOnboarded } from "./middlewares/auth.middleware.js";
import { errorHandler, notFound } from "./middlewares/error.middleware.js";

// Builds the Express app without connecting to the DB or listening, so tests
// can import it directly.
export function createApp() {
  const app = express();

  // The React Router server proxies API calls from localhost, so trust it to
  // pass along the client IP (used by rate limiting). Override for other setups.
  app.set("trust proxy", process.env.TRUST_PROXY || "loopback");

  app.use(express.static(path.resolve("./public")));
  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());
  app.use(cookieParser());

  // Attach user to every request (from JWT cookie)
  app.use(attachUser);

  app.set("view engine", "ejs");
  app.set("views", path.resolve("./views"));

  // Routes
  app.use("/post", postRoute);
  app.use("/api/auth", authRoute); // JSON API
  app.use("/auth", authRoute); // legacy EJS pages (/auth/login, /auth/signup)
  app.use("/onboarding", onboardingRoute);

  // Pages
  app.get("/", requireOnboarded, (req, res) => {
    return res.render("home", { user: res.locals.user });
  });

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
