import "@/app/ui/global.css";
import { clsx } from "clsx";
import { InterFont } from "@/app/ui/fonts";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={clsx(InterFont.className, 'antialiased')}>{children}</body>
    </html>
  );
}
