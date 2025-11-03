import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Providers } from "@/app/providers";
import { TutorContextProvider } from "@/contexts/TutorContext";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Providers>
      <TutorContextProvider>
        <main className="dark text-foreground bg-background">
          <Component {...pageProps} />
        </main>
      </TutorContextProvider>
    </Providers>
  );
}
