import type { Metadata } from "next";
import "./globals.css";
import { ResponseLogger } from "@/components/response-logger";
import { cookies } from "next/headers";
import FarcasterWrapper from "@/components/FarcasterWrapper";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const requestId = cookieStore.get("x-request-id")?.value;

  return (
        <html lang="en">
          <head>
            {requestId && <meta name="x-request-id" content={requestId} />}
          </head>
          <body className="antialiased"
          >
            
      <FarcasterWrapper>
        {children}
      </FarcasterWrapper>
      
            <ResponseLogger />
          </body>
        </html>
      );
}

export const metadata: Metadata = {
        title: "ECC Simplicity",
        description: "Dive into Elliptic Curve Cryptography with ECC Simplicity. Encrypt and decrypt messages effortlessly, while learning the underlying concepts in an easy-to-grasp manner.",
        other: { "fc:frame": JSON.stringify({"version":"next","imageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_a50f4131-7091-42ab-8a7f-7b6bb2be742a-KrolwhyDnrrwsJiCSsfJWq8ahTWUfe","button":{"title":"Open with Ohara","action":{"type":"launch_frame","name":"ECC Simplicity","url":"https://joined-joined-657.app.ohara.ai","splashImageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg","splashBackgroundColor":"#ffffff"}}}
        ) }
    };
