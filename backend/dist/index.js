import express from "express";
import ENV from "./configs/env.js";
import cors from "cors";
import router from "./routes/index.js";
import rateLimiterMiddleware from "./middlewares/ratelimter.js";
const app = express();
app.use(express.json());
app.use(cors());
app.use(rateLimiterMiddleware);
app.use('/api', router);
app.listen(ENV.PORT, () => {
    console.log(`Server started successfully on port: ${ENV.PORT}`);
});
//# sourceMappingURL=index.js.map