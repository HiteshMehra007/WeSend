import { Queue } from "bullmq";
import { redisConnection } from "./redisConnection.js";

const emailQueue = new Queue("email-queue", {
  connection: redisConnection,
});

export default emailQueue;
