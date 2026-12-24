import { createRoot } from "react-dom/client";
import { LanguageProvider } from "../app/components/LanguageContext";
import { LandingPage } from "./LandingPage";
import "../styles/fonts.css";
import "./landing.css";

createRoot(document.getElementById("root")!).render(
  <LanguageProvider>
    <LandingPage />
  </LanguageProvider>,
);
