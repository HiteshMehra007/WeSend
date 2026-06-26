import express from "express";
import emailQueue from "./emailQueue.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

app.post("/send-email", async (req, res) => {
  const { to, message, subject } = req.body;
  try {
    await emailQueue.add("custom-email", {
      to,
      subject,
      message,
    }, {
        attempts: 3,
        backoff: {
            type: 'exponential',
            delay: 1000,
        }
    });
    return res.send({ message: "Email Notification added to queue." });
  } catch (error) {
    console.log("Error while adding email job to queue: ", error);
    return res.status(400).send({ errorMessage: error.message });
  }
});

app.post("/welcome-email", async (req, res) => {
  const { to } = req.body;
  const subject = "Welcome to WeSend - Notification Service";
  const welcomeText = "Welcome to Email Notification Service, Thanks for subscribing!!";
  try {
    await emailQueue.add("welcome-email", {
      to,
      subject,
      message: welcomeText,
    }, {
        attempts: 3,
        backoff: {
            type: 'exponential',
            delay: 1000,
        }
    });
    return res.send({ message: "Email Notification added to queue." });
  } catch (error) {
    console.log("Error while adding email job to queue: ", error);
    return res.status(400).send({ errorMessage: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
