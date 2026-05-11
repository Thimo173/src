export function useToast() {
  return {
    toast: (options: { title?: string; description?: string; variant?: "default" | "destructive" }) => {
      console.log("Toast:", options);
    },
  };
}

export const toast = (options: { title?: string; description?: string; variant?: "default" | "destructive" }) => {
  console.log("Toast:", options);
};