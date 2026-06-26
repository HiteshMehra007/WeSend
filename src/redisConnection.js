const redisHost = process.env.REDIS_HOST || process.env.redisHost || "localhost";
const redisPort = Number(process.env.REDIS_PORT || process.env.redisPort || 6379);

export const redisConnection = {
  host: redisHost,
  port: redisPort,
};
