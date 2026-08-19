import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Sagar Patkar | Senior Frontend Engineer",
    description: "Portfolio of Sagar Patkar",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body className="font-sans antialiased">{children}</body>
        </html>
    );
}
