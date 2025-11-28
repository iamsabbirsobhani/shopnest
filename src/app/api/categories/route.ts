import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

// GET /api/categories - Get all categories
export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();

        const { data: categories, error } = await supabase
            .from('store_category')
            .select('*')
            .order('name', { ascending: true });

        if (error) {
            console.error('Database error:', error);
            return NextResponse.json({
                success: false,
                error: 'Failed to fetch categories',
            }, { status: 500 });
        }

        // Transform categories to match frontend expectations
        const transformedCategories = (categories || []).map(category => ({
            id: category.id,
            name: category.name,
            description: category.description,
            created_at: category.created_at,
            updated_at: category.updated_at
        }));

        return NextResponse.json(transformedCategories);

    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json({
            success: false,
            error: 'Internal server error',
        }, { status: 500 });
    }
}
