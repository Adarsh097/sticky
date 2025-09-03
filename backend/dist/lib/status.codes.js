import { StatusCodes } from "http-status-codes";
const HTTP = {
    OK: StatusCodes.OK, // 200
    CREATED: StatusCodes.CREATED, // 201
    BAD_REQUEST: StatusCodes.BAD_REQUEST, // 400
    UNAUTHORIZED: StatusCodes.UNAUTHORIZED, // 401
    FORBIDDEN: StatusCodes.FORBIDDEN, // 403
    NOT_FOUND: StatusCodes.NOT_FOUND, // 404
    INTERNAL_SERVER_ERROR: StatusCodes.INTERNAL_SERVER_ERROR, // 500
    RATE_LIMIT_EXCEED: StatusCodes.TOO_MANY_REQUESTS //429
};
export default HTTP;
//# sourceMappingURL=status.codes.js.map