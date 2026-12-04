"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import FloatingAdvisor from "@/src/components/advisor/FloatingAdvisor";
import AnimatedBackground from "@/src/components/AnimatedBackground";
import { UserProvider, useAuth } from "@/src/context/UserContext";

const NO_LAYOUT = ["/signin", "/login", "/signup", "/admin"];

function LayoutInner({ children }: { children: React.ReactNode }) {
    const pathname  = usePathname() ?? "";
    const { loggedIn } = useAuth();

    const hideLayout = NO_LAYOUT.some(p => pathname.startsWith(p));

    return (
        <div className="relative min-h-screen w-screen bg-[#0c0000] text-white overflow-x-hidden flex flex-col transition-colors duration-300">

            <AnimatedBackground variant="blue" density="medium" speed="slow" opacity={0.13} fixed />

            {!hideLayout && <Navbar />}

            <main role="main" className={`flex-1 w-full overflow-y-auto ${!hideLayout ? "pt-20" : ""}`}>
                {children}
            </main>

            {!hideLayout && <Footer />}

            {/* Floating AI Advisor — signed-in users only */}
            {!hideLayout && loggedIn && <FloatingAdvisor />}
        </div>
    );
}

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    return (
        <UserProvider>
            <LayoutInner>{children}</LayoutInner>
        </UserProvider>
    );
}
