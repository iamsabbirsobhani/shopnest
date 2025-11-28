import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();

        // First, let's test the connection with a simple query
        const { data: testData, error: testError } = await supabase
            .from('store_brand')
            .select('count')
            .limit(1);

        if (testError) {
            return NextResponse.json({
                success: false,
                error: 'Database connection failed',
                details: testError.message,
                code: testError.code
            }, { status: 500 });
        }

        // Check if we already have data
        const { count: existingBrands } = await supabase
            .from('store_brand')
            .select('*', { count: 'exact', head: true });

        const { count: existingProducts } = await supabase
            .from('store_product')
            .select('*', { count: 'exact', head: true });

        if (existingProducts > 0) {
            return NextResponse.json({
                success: true,
                message: 'Database already has data',
                data: {
                    existingBrands,
                    existingProducts
                }
            });
        }

        // Create a simple brand first
        const { data: brand, error: brandError } = await supabase
            .from('store_brand')
            .insert([{
                name: 'Test Brand',
                description: 'A test brand for development',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }])
            .select('id')
            .single();

        if (brandError) {
            return NextResponse.json({
                success: false,
                error: 'Failed to create brand',
                details: brandError.message
            }, { status: 500 });
        }

        // Create a simple category
        const { data: category, error: categoryError } = await supabase
            .from('store_category')
            .insert([{
                name: 'Test Category',
                description: 'A test category for development',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }])
            .select('id')
            .single();

        if (categoryError) {
            return NextResponse.json({
                success: false,
                error: 'Failed to create category',
                details: categoryError.message
            }, { status: 500 });
        }

        // Create a simple product
        const { data: product, error: productError } = await supabase
            .from('store_product')
            .insert([{
                unique_id: 'TEST-PROD-001',
                name: 'Test Product',
                price: 29.99,
                discount: 10,
                description: 'A test product for development',
                gender: 'male',
                size_and_fit: 'Regular fit',
                look_after_me: 'Machine wash cold',
                origin_url: 'https://example.com/test-product',
                is_active: true,
                brand_id: brand.id,
                category_id: category.id,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }])
            .select('id, name')
            .single();

        if (productError) {
            return NextResponse.json({
                success: false,
                error: 'Failed to create product',
                details: productError.message
            }, { status: 500 });
        }

        return NextResponse.json({
            success: true,
            message: 'Simple seeding completed successfully!',
            data: {
                brandId: brand.id,
                categoryId: category.id,
                productId: product.id,
                productName: product.name
            }
        });

    } catch (error) {
        console.error('Simple seeding error:', error);
        return NextResponse.json({
            success: false,
            error: 'Internal server error',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
