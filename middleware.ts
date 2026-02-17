import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request: req,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return req.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => {
                        req.cookies.set(name, value);
                        supabaseResponse.cookies.set(name, value, options);
                    });
                },
            },
        }
    );

    const {
        data: { session },
    } = await supabase.auth.getSession();

    // Check if accessing admin routes
    const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');

    // Check if accessing student routes
    const isStudentRoute = req.nextUrl.pathname.startsWith('/student');

    // Check if accessing calendar
    const isCalendarRoute = req.nextUrl.pathname.startsWith('/calendar');

    // Redirect to login if no session for any protected route
    if ((isAdminRoute || isStudentRoute || isCalendarRoute) && !session) {
        const redirectUrl = req.nextUrl.clone();
        redirectUrl.pathname = '/login';
        return NextResponse.redirect(redirectUrl);
    }

    // If user has session and trying to access admin routes, verify admin role
    if (isAdminRoute && session) {
        const { data: adminData, error } = await supabase
            .from('admin_db')
            .select('admin_id')
            .eq('admin_gmail', session.user.email)
            .single();

        // If not an admin, redirect to student dashboard
        if (error || !adminData) {
            const redirectUrl = req.nextUrl.clone();
            redirectUrl.pathname = '/student';
            return NextResponse.redirect(redirectUrl);
        }
    }

    return supabaseResponse;
}

export const config = {
    matcher: ['/student/:path*', '/admin/:path*', '/calendar/:path*'],
};

