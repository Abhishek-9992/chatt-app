import aj from "../lib/arcjet.js";
import { isSpoofedBot } from "@arcjet/inspect";

export const arcjetMiddleware = async (req, res, next) => {
  try {
    const decision = await aj.protect(req);

    if (decision.isDenied()) {
      return res.status(429).json({ message: "Forbidden" });
    } else if (decision.reason.isBot()) {
      return res.status(403).json({ message: "bot access denied" });
    } else {
      return res.status(403).json({
        message: "Access denied",
      });
    }
    next();
  } catch (error) {
    console.error("Error in Arcjet middleware:", error);
    next();
  }
};
