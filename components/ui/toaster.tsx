export const Toaster = () => <div id="toast-container" />;
export const toast = { success: (msg: string) => console.log(msg), error: (msg: string) => console.error(msg) };