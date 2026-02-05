import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose.connect("mongodb+srv://vinaysahani9:Dhirendra123@cluster0.6e8exnp.mongodb.net");

const cardSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
});

const Card = mongoose.model("Card", cardSchema);

/* 🔹 Multer setup */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

/* 🔹 Upload API (Admin) */
app.post("/upload", upload.single("image"), async (req, res) => {
  const newCard = new Card({
    title: req.body.title,
    description: req.body.description,
    image: req.file.filename,
  });
  await newCard.save();
  res.json({ success: true });
});

/* 🔹 Fetch Cards (User) */
app.get("/cards", async (req, res) => {
  const cards = await Card.find();
  res.json(cards);
});

app.listen(5000, () => console.log("Server running on 5000"));
