import express from "express";
import taskRouter from "./routers/taskRouter.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use("/tasks", taskRouter);

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
  console.log(`http://localhost:${port}/`);
});
