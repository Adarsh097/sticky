import type { NextFunction, Request, Response } from "express";
declare const rateLimiterMiddleware: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export default rateLimiterMiddleware;
//# sourceMappingURL=ratelimter.d.ts.map