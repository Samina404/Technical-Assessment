import { useEffect } from "react";
import useSocketStore from "@/store/socketStore";
import useAuthStore from "@/store/authStore";

export const useSocket = () => {
  const { user, isAuthenticated } = useAuthStore();
  const { connect, disconnect, socket, isConnected } = useSocketStore();

  useEffect(() => {
    if (isAuthenticated && user) {
      connect(user.id);
    } else {
      disconnect();
    }

    if (socket) {
      socket.on("notification", (data) => {
        console.log("Real-time notification:", data);
        // We'll handle this in a store later
      });
      
      socket.on("presence", (users) => {
        console.log("Online users:", users);
      });
    }

    return () => {
      if (socket) {
        socket.off("notification");
        socket.off("presence");
      }
      disconnect();
    };
  }, [isAuthenticated, user, connect, disconnect, socket]);

  return { socket, isConnected };
};
