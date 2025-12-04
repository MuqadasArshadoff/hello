import Bookmark from "../../models/bookmark.model.js";
import { ApiError } from "../../core/utils/api-error.js";

export const createBookmark = async (userId, jobId) => {
  const exists = await Bookmark.findOne({ userId, jobId });
  if (exists) throw new ApiError(400, "Job already bookmarked");
  const bookmark = await Bookmark.create({ userId, jobId });
  return bookmark;
};

export const removeBookmark = async (userId, jobId) => {
  const removed = await Bookmark.findOneAndDelete({ userId, jobId });
  if (!removed) throw new ApiError(404, "Bookmark not found");
  return true;
};

export const listBookmarks = async (userId) => {
  const bookmarks = await Bookmark.find({ userId }).populate("jobId");
  return bookmarks;
};
