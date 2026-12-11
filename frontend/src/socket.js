import { io } from "socket.io-client";
import { API_URL } from "./api";

const socket = io(import.meta.env.VITE_SOCKET_URL || API_URL, {
  autoConnect: false,
});

export function connectSocket() {
  socket.auth = { token: localStorage.getItem("token") };
  socket.connect();
}

export { socket };