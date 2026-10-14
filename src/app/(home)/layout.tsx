import type { Metadata, Viewport } from "next"
import "../../styles/globals.css"
import Navbar from "@/components/(global)/navbar/Navbar"
import { Footer } from "@/components/(global)/Footer"

export const viewport: Viewport = {
    themeColor: "776dd4"
}

export const metadata: Metadata = {
    title: "bore",
    description: "The only aesthetic multi-functional Discord bot you need.",
    twitter: {
        site: "https://borebot.vercel.app/",
        card: "player"
    },
    openGraph: {
        url: "https://borebot.vercel.app/",
        type: "website",
        title: "bore",
        siteName: "bore.rest",
        description: "The only aesthetic multi-functional Discord bot you need.",
        images: [
            {
                url: "https://r2.bore.rest/bore-new.png",
                width: 500,
                height: 500,
                alt: "bore"
            }
        ]
    }
}

export default function boreMain({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body className={`bg-bore-100 font-satoshi`}>
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    )
}
