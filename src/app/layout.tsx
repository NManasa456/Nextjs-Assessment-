import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Navbar from "@/components/Navbar";
import { Box } from "@mui/material";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Anti-Gravity Web App",
  description: "Frontend Assessment Task - Premium UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <Providers>
          <Navbar />
          <Box component="main" sx={{ p: { xs: 2, md: 4 }, minHeight: 'calc(100vh - 64px)' }}>
            {children}
          </Box>
        </Providers>
      </body>
    </html>
  );
}
