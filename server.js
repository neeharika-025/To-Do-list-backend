const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const taskRoutes = require("./routes/tasks");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Focus Task Manager API is running." });
});

app.use("/api/tasks", taskRoutes);

async function startServer() {
  try {
    let mongoUri = process.env.MONGO_URI;

    if (mongoUri && mongoUri.includes("<db_password>")) {
      console.warn(
        "Detected placeholder password in MONGO_URI; falling back to in-memory database.",
      );
      mongoUri = undefined;
    }

    if (!mongoUri) {
      const mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
      console.log("Using in-memory MongoDB for local development.");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
