import { Types } from "mongoose";

export function use_object_id(
	id: string | Types.ObjectId | { _id: Types.ObjectId },
) {
	// A populated reference is a document, so use its _id. As before, a missing id
	// gives a new id that matches no document.
	const value =
		typeof id === "string" || id instanceof Types.ObjectId ? id : id?._id;
	return new Types.ObjectId(value);
}
