import axios from "axios";

export interface Notification {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
}

// Sent over HTTPS because the host can't reach Gmail's SMTP server.
const notifyYou = async (msg: Notification) => {
    const { RESEND_API_KEY, NOTIFY_EMAIL } = process.env;
    if (!RESEND_API_KEY || !NOTIFY_EMAIL) {
        throw new Error("RESEND_API_KEY or NOTIFY_EMAIL is not set");
    }

    try {
        await axios.post(
            "https://api.resend.com/emails",
            {
                from: "Portfolio Bot <onboarding@resend.dev>",
                to: [NOTIFY_EMAIL],
                subject: "📩 New Message Received!",
                text: [
                    `From: ${msg.name || "Anonymous"}`,
                    msg.email && `Email: ${msg.email}`,
                    msg.subject && `Subject: ${msg.subject}`,
                    `Message: ${msg.message || "No content"}`,
                ].filter(Boolean).join("\n"),
                ...(msg.email && { reply_to: msg.email }),
            },
            {
                headers: { Authorization: `Bearer ${RESEND_API_KEY}` },
                timeout: 10000,
            }
        );
    } catch (error) {
        // Don't rethrow the axios error: it carries the API key in its headers.
        if (axios.isAxiosError(error)) {
            const reason = error.response?.data?.message || error.message;
            throw new Error(`Resend failed (${error.response?.status ?? error.code}): ${reason}`);
        }
        throw error;
    }
}
export default notifyYou;
