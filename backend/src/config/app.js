import express from "express";

const app = express();

// routes imported

import userRouter from "../routes/user.route.js";

// routes declaration 

app.use(express.json())

app.use("/api/v1/users", userRouter);

// example route: http://localhost:8000/api/v1/users/register

export default app;