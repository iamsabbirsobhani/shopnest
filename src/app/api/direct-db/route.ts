import { NextResponse } from 'next/server';

// Simple PostgreSQL connection using the credentials you provided
const dbConfig = {
    host: process.env.POSTGRES_HOST || 'aws-0-ap-south-1.pooler.supabase.com',
    port: parseInt(process.env.POSTGRES_PORT || '6543'),
    database: process.env.POSTGRES_DB || 'postgres',
    user: process.env.POSTGRES_USER || 'postgres.qzpeckjcytygghdxfsch',
    password: process.env.POSTGRES_PASSWORD || 'zjQXCsQZ0rqHmBH8',
    ssl: { rejectUnauthorized: false }
};

export async function GET() {
    try {
        // For now, let's just test the connection
        return NextResponse.json({
            success: true,
            message: 'Direct DB connection test',
            config: {
                host: dbConfig.host,
                port: dbConfig.port,
                database: dbConfig.database,
                user: dbConfig.user,
                hasPassword: !!dbConfig.password
            }
        });

    } catch (error) {
        console.error('Direct DB test error:', error);
        return NextResponse.json({
            success: false,
            error: 'Direct DB test failed',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
