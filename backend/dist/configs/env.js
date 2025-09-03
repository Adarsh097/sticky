import dotenv from "dotenv";
dotenv.config();
const ENV = {
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN
};
export default ENV;
//# sourceMappingURL=env.js.map