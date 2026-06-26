import { Platform } from "react-native";
import axios from "axios";

const API_URL =
  Platform.OS === "web"
    ? "http://localhost:5000/api"
    : "http://192.168.34.9:5000/api"; // Replace with your PC's Wi-Fi IP

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;