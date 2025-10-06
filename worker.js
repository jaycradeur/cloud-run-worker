import express from "express";
import { Storage } from "@google-cloud/storage";

const app = express();
app.use(express.json());

// env
const storage = new Storage();
const bucket = storage.bucket(process.env.GCS_BUCKET);
const SECRET  = process.env.WORKER_SHARED_SECRET;

// health
app.get("/", (_req, res) => res.send("worker alive"));

// reachability stub
app.post("/render", (req, res) => {
  if (req.headers["x-worker-secret"] !== SECRET) {
    return res.status(401).json({ error: "unauthorized" });
  }
  return res.json({ ok: true });
});

app.listen(process.env.PORT || 8080, () => console.log("worker up"));
