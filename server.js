import express from "express";
import "dotenv/config";
import session from "express-session";

import { taskRouter } from "./routers/taskRouter.js";
import { authRouter } from "./routers/authRouter.js";
import { requireAuth } from "./middlewares/authMiddleware.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
    },
  }),
);

app.use("/tasks", requireAuth, taskRouter);
app.use("/", authRouter);

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
  console.log(`http://localhost:${port}/`);
});
