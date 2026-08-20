import express from "express";
import router from "./src/routes/packageRoutes.js";
import connectDB from "./src/mongoConnect/db.js";
import dotenv from "dotenv";
import errHandler from "./src/middleWare/errHandler.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

await connectDB();

app.use("/pack", router);

app.get("/health", (req, res) => {
  res.send("Working!!!");
});

app.use(errHandler);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
