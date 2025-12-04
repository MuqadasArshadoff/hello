import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import jwt from "jsonwebtoken";

const isLoggedIn = asyncHandler(async (req, res, next) => {
    const accessTokenFromCookie = req.cookies?.userAccessToken;
    const authHeader = req.headers.authorization;
    const accessTokenFromHeader = authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

    const accessToken = accessTokenFromCookie || accessTokenFromHeader;

    if (!accessToken) {
        throw new ApiError(401, "Unauthorized — no access token found");
    }

    try {
        const decodedAccessToken = jwt.verify(
            accessToken,
            process.env.ACCESS_TOKEN_SECRET
        );

        req.user = decodedAccessToken;
        next();
    } catch (error) {
        throw new ApiError(401, "Invalid or expired token");
    }
});

export { isLoggedIn };
