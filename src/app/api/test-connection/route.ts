import { NextResponse } from 'next/server';

export async function GET() {
    try {
        // Check environment variables
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

        return NextResponse.json({
            success: true,
            message: 'Connection test',
            environment: {
                hasSupabaseUrl: !!supabaseUrl,
                hasSupabaseKey: !!supabaseAnonKey,
                supabaseUrl: supabaseUrl ? supabaseUrl.substring(0, 30) + '...' : 'Not set',
                nodeEnv: process.env.NODE_ENV
            }
        });

    } catch (error) {
        console.error('Connection test error:', error);
        return NextResponse.json({
            success: false,
            error: 'Connection test failed',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
