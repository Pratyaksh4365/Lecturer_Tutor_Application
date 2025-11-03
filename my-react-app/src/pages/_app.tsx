import type { AppProps } from "next/app";
import { ChakraProvider } from "@chakra-ui/react";
import { AuthProvider } from "@/context/AuthContext";
import TutorProvider from "@/context/TutorContext";
import LecturerProvider from "@/context/LectureContext";
import "../styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider>
      <AuthProvider>
        <TutorProvider>
          <LecturerProvider>
            <Component {...pageProps} />
          </LecturerProvider>
        </TutorProvider>
      </AuthProvider>
    </ChakraProvider>
  );
}
