// ==========================================================
// notify.ts: a system notification when a session or break ends.
// It appears on top of other tabs and apps, so the user sees it
// even when the timer's tab is hidden.
// ==========================================================
const supported = typeof window !== "undefined" && "Notification" in window;
/** Must be called from a click: browsers only show the permission prompt then. */
export function askToNotify() {
    if (!supported || Notification.permission !== "default")
        return;
    void Notification.requestPermission(); // the answer is remembered by the browser
}
/** Shows a notification, but only if the user is looking somewhere else. */
export function notify(title, body) {
    if (!supported || Notification.permission !== "granted")
        return;
    if (document.visibilityState === "visible" && document.hasFocus())
        return; // already looking
    try {
        const notification = new Notification(title, {
            body,
            icon: "assets/favicon.svg",
            tag: "good-enough", // a new notification replaces the old one
            requireInteraction: true, // stays on screen until the user reacts
        });
        // Clicking it brings the timer's tab back to the front
        notification.addEventListener("click", () => {
            window.focus();
            notification.close();
        });
    }
    catch {
        // some mobile browsers only allow notifications from a service worker
    }
}
