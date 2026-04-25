import express from "express";
import "dotenv/config.js";

export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// app.get("/", (_, res) => {
//   res.status(200).json({ success: true, message: "Server is working" });
// });

app.get("/health", (_, res) => {
  res.status(200).json({ success: true, message: "OK" });
});
