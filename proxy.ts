import { withAuth } from "next-auth/middleware";

export default withAuth({
    callbacks: {
        authorized: ({ token }) => token?.role === "ADMIN",
    },
    // Send unauthenticated visitors to the store's own login page instead of
    // NextAuth's generic /api/auth/signin screen.
    pages: {
        signIn: "/login",
    },
});

export const config = {
    matcher: ["/admin/:path*"],
};
