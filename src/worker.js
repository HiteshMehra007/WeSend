import { Worker } from "bullmq";
import { sendEmail } from "./email.js";
import { redisConnection } from "./redisConnection.js";

const worker = new Worker(
  "email-queue",
  async (job) => {
    const {
      data: { to, subject, message },
    } = job;
    console.log("Job details: ", job);

    // Send email
    try {
      await sendEmail(to, subject, message);
      console.log("Email Send successfully - id: ", job.id);
    } catch (error) {
      console.error(`Error while sending the email - id: ${job.id}`, error);
    }
  },
  {
    connection: redisConnection,
  },
);
