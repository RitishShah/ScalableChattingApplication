import { Redis } from "ioredis";

const redis = new Redis({ host: "localhost", port: Number(process.env.REDIS_PORT) });

export default redis;