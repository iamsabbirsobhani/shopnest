import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();

        // Test basic connection
        const { data: connectionTest, error: connectionError } = await supabase
            .from('store_product')
            .select('count')
            .limit(1);

        if (connectionError) {
            return NextResponse.json({
                success: false,
                error: 'Database connection failed',
                details: connectionError.message,
                code: connectionError.code
            }, { status: 500 });
        }

        // Get total count of products
        const { count: totalProducts, error: countError } = await supabase
            .from('store_product')
            .select('*', { count: 'exact', head: true });

        if (countError) {
            return NextResponse.json({
                success: false,
                error: 'Count query failed',
                details: countError.message
            }, { status: 500 });
        }

        // Get a few sample products
        const { data: sampleProducts, error: productsError } = await supabase
            .from('store_product')
            .select(`
        id,
        unique_id,
        name,
        price,
        gender,
        is_active,
        brand_id,
        category_id
      `)
            .limit(10);

        if (productsError) {
            return NextResponse.json({
                success: false,
                error: 'Products query failed',
                details: productsError.message
            }, { status: 500 });
        }

        // Check products by gender and active status
        const { count: activeFemaleCount } = await supabase
            .from('store_product')
            .select('id', { count: 'exact', head: true })
            .eq('is_active', true)
            .eq('gender', 'female');

        const { count: activeMaleCount } = await supabase
            .from('store_product')
            .select('id', { count: 'exact', head: true })
            .eq('is_active', true)
            .eq('gender', 'male');

        const { count: activeUnisexCount } = await supabase
            .from('store_product')
            .select('id', { count: 'exact', head: true })
            .eq('is_active', true)
            .eq('gender', 'unisex');

        const { count: inactiveCount } = await supabase
            .from('store_product')
            .select('id', { count: 'exact', head: true })
            .eq('is_active', false);

        // Get unique gender values
        const { data: genderValues } = await supabase
            .from('store_product')
            .select('gender')
            .limit(1000);

        const uniqueGenders = [...new Set((genderValues || []).map(p => p.gender))];

        // Test brands and categories
        const { data: brands, error: brandsError } = await supabase
            .from('store_brand')
            .select('id, name')
            .limit(5);

        const { data: categories, error: categoriesError } = await supabase
            .from('store_category')
            .select('id, name')
            .limit(5);

        return NextResponse.json({
            success: true,
            data: {
                totalProducts,
                activeProductsByGender: {
                    female: activeFemaleCount || 0,
                    male: activeMaleCount || 0,
                    unisex: activeUnisexCount || 0,
                    inactive: inactiveCount || 0
                },
                uniqueGendersInDatabase: uniqueGenders,
                sampleProducts: sampleProducts || [],
                brands: brands || [],
                categories: categories || [],
                brandsError: brandsError?.message,
                categoriesError: categoriesError?.message
            }
        });

    } catch (error) {
        console.error('Debug API error:', error);
        return NextResponse.json({
            success: false,
            error: 'Internal server error',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}

