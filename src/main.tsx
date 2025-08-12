import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AppRouter from "./AppRouter";
import { PostsContextProvider } from "./hooks/usePosts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PostsContextProvider>
      <AppRouter />
    </PostsContextProvider>
  </StrictMode>
);
