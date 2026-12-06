import localFont from "next/font/local";
import "./globals.css";
import "./warm-studio.css";
import {
  ClerkProvider
} from '@clerk/nextjs'
import { Toaster } from "@/components/ui/sonner"
// import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
const inter = localFont({ src: "./fonts/inter-latin.woff2", weight: "100 900", display: "swap" });

export const metadata = {
  title: "VocalHire AI",
  description: "Practice your interview answers out loud.",
};

export default function RootLayout({ children }) {
  return (
    
    <ClerkProvider >
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <Toaster />
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
          >
            {children}
          </ThemeProvider>
          </body>
      </html>
    </ClerkProvider>
  );
}


// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         <ClerkProvider>
//           <Toaster />
//           <ThemeProvider
//             attribute="class"
//             defaultTheme="white"
//             enableSystem
//             disableTransitionOnChange
//           >
//             {children}
//           </ThemeProvider>
//         </ClerkProvider>
//       </body>
//     </html>
//   );
// }