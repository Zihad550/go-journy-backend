import type { RequestHandler } from "express";

function catchAsync<P = Record<string, string | string[]>>(
	fn: RequestHandler<P>,
): RequestHandler<P> {
	return (req, res, next) => {
		Promise.resolve(fn(req, res, next)).catch((err) => next(err));
	};
}

export default catchAsync;
