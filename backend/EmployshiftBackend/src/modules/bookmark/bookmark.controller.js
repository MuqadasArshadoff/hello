import { asyncHandler } from "../../core/utils/async-handler.js";
import * as service from "./bookmark.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";

export const create = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { jobId } = req.body;
  const bookmark = await service.createBookmark(userId, jobId);
  return res.status(201).json(new ApiResponse(201, bookmark, "Bookmarked"));
});

export const remove = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { jobId } = req.body;
  await service.removeBookmark(userId, jobId);
  return res.status(200).json(new ApiResponse(200, {}, "Bookmark removed"));
});

export const list = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const bookmarks = await service.listBookmarks(userId);
  return res.status(200).json(new ApiResponse(200, bookmarks, "Bookmarks fetched"));
});
