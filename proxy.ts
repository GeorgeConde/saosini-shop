import { withAuth } from "next-auth/middleware";

export default withAuth({
    callbacks: {
        // /admin needs the ADMIN role; /cuenta (customer area) any signed-in user.
        authorized: ({ token, req }) => {
            if (req.nextUrl.pathname.startsWith("/admin")) return token?.role === "ADMIN";
            return Boolean(token);
        },
    },
    // Send unauthenticated visitors to the store's own login page instead of
    // NextAuth's generic /api/auth/signin screen.
    pages: {
        signIn: "/login",
    },
});

export const config = {
    matcher: ["/admin/:path*", "/cuenta/:path*"],
};
