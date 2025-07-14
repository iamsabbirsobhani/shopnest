import { type NextRequest, NextResponse } from 'next/server'

// Define public routes that don't require authentication
const publicRoutes = [
    '/',
    '/login',
    '/auth',
    '/products',
    '/product/details',
    '/checkout',
    '/order-confirmation',
    '/favorites', // Allow access to favorites page
    '/user/profile', // Allow access to profile pages for demo users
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

    // For demo mode, allow access to all routes
    // In production, you would check for proper authentication here
    if (isPublicRoute) {
        return NextResponse.next()
    }

    // For protected routes in demo mode, allow access
    // In production, you would check authentication here
    return NextResponse.next()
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