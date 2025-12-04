// src/modules/notification/notification.service.js
import Notification from "../../models/notification.model.js";
import { sendEmail } from "../../shared/helpers/mail.helper.js"; // ✅ now exists
import User from "../../models/user.model.js";

export const createNotification = async ({ userId, type = "system", title, message, data = {}, sendMail = false }) => {
    const notif = await Notification.create({ userId, type, title, message, data });

    if (sendMail) {
        const user = await User.findById(userId);
        if (user && user.userEmail) {
            try {
                await sendEmail({
                    to: user.userEmail,
                    subject: title,
                    html: `<p>${message}</p>`,
                });
            } catch (e) {
                console.error("Notification email error:", e);
            }
        }
    }

    return notif;
};

export const getNotificationsForUser = async (userId, { unreadOnly = false } = {}) => {
    const query = { userId };
    if (unreadOnly) query.isRead = false;
    return Notification.find(query).sort({ createdAt: -1 });
};

export const markAsRead = async (userId, notificationId) => {
    const notif = await Notification.findOneAndUpdate(
        { _id: notificationId, userId },
        { isRead: true },
        { new: true }
    );
    if (!notif) throw new Error("Notification not found");
    return notif;
};

export const markAllRead = async (userId) => {
    await Notification.updateMany({ userId, isRead: false }, { isRead: true });
    return true;
};

export const deleteNotification = async (userId, notificationId) => {
    const removed = await Notification.findOneAndDelete({ _id: notificationId, userId });
    if (!removed) throw new Error("Notification not found");
    return true;
};
