import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from './utils/supabase/middleware'

// Define public routes that don't require authentication
const publicRoutes = [
    '/',
    '/login',
    '/auth',
    '/products',
    '/product/details',
    '/checkout',
    '/order-confirmation',
]

// Define static asset patterns that should be ignored
const staticAssetPatterns = [
    '/_next/static',
    '/_next/image',
    '/_next/webpack-hmr',
    '/favicon.ico',
    '/api',
    '/images',
    '/public',
]

// Define file extensions that should be ignored
const staticFileExtensions = [
    '.css',
    '.js',
    '.png',
    '.jpg',
    '.jpeg',
    '.gif',
    '.svg',
    '.webp',
    '.ico',
    '.woff',
    '.woff2',
    '.ttf',
    '.eot',
]

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Skip middleware for static assets and API routes
    if (
        staticAssetPatterns.some(pattern => pathname.startsWith(pattern)) ||
        staticFileExtensions.some(ext => pathname.endsWith(ext)) ||
        pathname.includes('.')
    ) {
        return NextResponse.next()
    }

    // Check if the route is public
    const isPublicRoute = publicRoutes.some(route =>
        pathname === route || pathname.startsWith(route + '/')
    )

    // Update session and get user info
    const supabaseResponse = await updateSession(request)

    // Check if user is authenticated by looking for user headers
    const userId = supabaseResponse.headers.get('x-user-id')
    const isAuthenticated = !!userId

    // For public routes, just return the response
    if (isPublicRoute) {
        return supabaseResponse
    }

    // For protected routes, check if user is authenticated
    if (!isAuthenticated) {
        // Redirect to login page
        const url = request.nextUrl.clone()
        url.pathname = '/login'
        return NextResponse.redirect(url)
    }

    // User is authenticated, allow access to protected route
    return supabaseResponse
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - _next/webpack-hmr (hot reload in development)
         * - favicon.ico (favicon file)
         * - api (API routes)
         * - files with extensions (css, js, images, etc.)
         */
        '/((?!_next/static|_next/image|_next/webpack-hmr|favicon.ico|api|.*\\.(?:css|js|png|jpg|jpeg|gif|svg|webp|ico|woff|woff2|ttf|eot)$).*)',
    ],
}