import type { AppProps } from "next/app";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";

const sans = Geist({ subsets: ["latin"], weight: ["400", "600"], display: "swap", variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "600"], display: "swap", variable: "--font-geist-mono" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Script id="theme-init" strategy="beforeInteractive">
        {`
          (function () {
            document.documentElement.classList.add("js");
            try {
              var stored = localStorage.getItem("theme");
              var prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
              var theme = stored || (prefersLight ? "light" : "dark");
              document.documentElement.dataset.theme = theme;
              document.documentElement.style.colorScheme = theme;
            } catch (e) {
              document.documentElement.dataset.theme = "dark";
              document.documentElement.style.colorScheme = "dark";
            }
          })();
        `}
      </Script>
      <style jsx global>{`
        :root {
          --font-geist: ${sans.style.fontFamily};
          --font-geist-mono: ${mono.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
