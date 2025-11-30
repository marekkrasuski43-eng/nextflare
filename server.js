import express from "express";
import cors from "cors";
import { exec } from "child_process";
import path from "path";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/download", (req, res) => {
  const url = req.body.url;
  if (!url) return res.status(400).send("Brak URL!");

  const output = "audio.mp3";

  exec(`yt-dlp -f bestaudio --extract-audio --audio-format mp3 -o ${output} ${url}`, (err) => {
    if (err) return res.status(500).send("Błąd pobierania");

    const file = fs.readFileSync(output);
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Disposition", "attachment; filename=audio.mp3");

    res.send(file);

    fs.unlinkSync(output);
  });
});

app.listen(10000, () => console.log("Server działa na porcie 10000"));
