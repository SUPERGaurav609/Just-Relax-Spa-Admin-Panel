import React from "react";
import ReactDOM from "react-dom/client";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import App from "./App.jsx";
import "./index.css";

const theme = extendTheme({
  colors: {
    spa: {
      50: "#FCFBF8",
      100: "#F7F1E7",
      200: "#e8dfd1",
      300: "#d4b370",
      400: "#c2994d",
      500: "#a67c32",
      600: "#856024",
      700: "#634719",
      800: "#432f10",
      900: "#221910",
    },
  },
  fonts: {
    heading: "'Playfair Display', Georgia, serif",
    body: "'Plus Jakarta Sans', Inter, sans-serif",
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: "600",
        borderRadius: "12px",
      },
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </React.StrictMode>
);
