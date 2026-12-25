import status from "http-status";
import type IJwtPayload from "../../interfaces/jwt.interface";
import catchAsync from "../../utils/catch-async";
import sendResponse from "../../utils/send-response";
import { RideServices } from "./ride.service";

const requestRide = catchAsync(async (req, res) => {
	const data = await RideServices.requestRide(
		req.body,
		req.user as IJwtPayload,
	);
	sendResponse(res, {
		data,
		statusCode: status.OK,
		message: "Ride requested successfully",
		success: true,
	});
});

const cancelRide = catchAsync<{ id: string }>(async (req, res) => {
	const data = await RideServices.cancelRide(
		req.user as IJwtPayload,
		req.params.id,
	);
	sendResponse(res, {
		data,
		statusCode: status.OK,
		message: "Ride cancelled successfully",
		success: true,
	});
});

const getRideInfo = catchAsync<{ id: string }>(async (req, res) => {
	const data = await RideServices.getRideInfo(
		req.user as IJwtPayload,
		req.params.id,
	);

	sendResponse(res, {
		data,
		statusCode: status.OK,
		message: "Ride info retrieved successfully",
		success: true,
	});
});

const manageRideStatus = catchAsync<{ id: string }>(async (req, res) => {
	const data = await RideServices.manageRideStatus(
		req.user as IJwtPayload,
		req.params.id,
		req.body.status,
	);

	sendResponse(res, {
		data,
		statusCode: status.OK,
		message: "Ride status updated successfully",
		success: true,
	});
});

const getRides = catchAsync(async (req, res) => {
	const data = await RideServices.getRides(req.user as IJwtPayload);

	sendResponse(res, {
		data,
		statusCode: status.OK,
		message: "Ride info retrieved successfully",
		success: true,
	});
});

const showInterest = catchAsync<{ id: string }>(async (req, res) => {
	const data = await RideServices.showInterest(
		req.user as IJwtPayload,
		req.params.id,
	);
	sendResponse(res, {
		data,
		statusCode: status.OK,
		success: true,
		message: "Interest shown successfully",
	});
});

const acceptDriver = catchAsync<{ id: string }>(async (req, res) => {
	const data = await RideServices.acceptDriver(
		req.user as IJwtPayload,
		req.params.id,
		req.body.driverId,
		req.body.paymentId,
	);
	sendResponse(res, {
		data,
		statusCode: status.OK,
		success: true,
		message: "Driver accepted successfully",
	});
});

const deleteRideById = catchAsync<{ id: string }>(async (req, res) => {
	const data = await RideServices.deleteRideById(req.params.id);
	sendResponse(res, {
		data,
		statusCode: status.OK,
		success: true,
		message: "Ride deleted successfully",
	});
});

const getAvailableRides = catchAsync(async (req, res) => {
	const filters = {
		minPrice: req.query.minPrice
			? Number.parseFloat(req.query.minPrice as string)
			: undefined,
		maxPrice: req.query.maxPrice
			? Number.parseFloat(req.query.maxPrice as string)
			: undefined,
		riderName: req.query.riderName as string | undefined,
		pickupLat: req.query.pickupLat as string | undefined,
		pickupLng: req.query.pickupLng as string | undefined,
		destLat: req.query.destLat as string | undefined,
		destLng: req.query.destLng as string | undefined,
	};
	const data = await RideServices.getAvailableRidesWithFilters(filters);

	sendResponse(res, {
		data,
		statusCode: status.OK,
		message: "Available rides retrieved successfully",
		success: true,
	});
});

export const RideControllers = {
	requestRide,
	cancelRide,
	getRideInfo,
	manageRideStatus,
	getRides,
	showInterest,
	acceptDriver,
	deleteRideById,
	getAvailableRides,
};
