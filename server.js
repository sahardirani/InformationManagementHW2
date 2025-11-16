const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const path = require("path");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const cron = require("node-cron");
// Utilities and Configurations
const { logger, apiLoggerMiddleware } = require("./logger");

const rootRoute = require("./route.index");

dotenv.config();

// Configure static file serving with proper MIME types
app.use(express.static("public", {
  setHeaders: (res, path) => {
    if (path.endsWith('.js')) {
      res.setHeader('Content-Type', 'application/javascript');
    } else if (path.endsWith('.css')) {
      res.setHeader('Content-Type', 'text/css');
    }
  }
}));
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false, limit: "10mb" }));

// parse application/json
app.use(bodyParser.json({ limit: "10mb" }));

// parse multipart/form-data (for FormData from fetch)
app.use(multer().none());
// cors
app.use(cors());

app.use(apiLoggerMiddleware);
// app.use(domainRestrictionMiddleware);
app.get("/healthCheck", async (req, res) => {
  try {
    res.send({ status: true, data: "server is live" });
  } catch (error) {
    console.log(error);
    res.status(400).send(error);
  }
});

app.use("/", rootRoute);

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", "views");

// Cron job to call healthCheck endpoint every 30 seconds
cron.schedule("*/30 * * * * *", async () => {
  try {
    const response = await fetch(
      "https://buddy-finder-y24w.onrender.com/healthCheck"
    );
    const data = await response.json();
    console.log(
      `Health check successful at ${new Date().toISOString()}:`,
      data
    );
  } catch (error) {
    console.error(
      `Health check failed at ${new Date().toISOString()}:`,
      error.message
    );
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// 404 handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
