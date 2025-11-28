import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

// GET /api/categories/[id]/products - Get products for a specific category
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const supabase = await createClient();
        const { searchParams } = new URL(request.url);

        // Validate category ID
        const categoryId = parseInt(id);
        if (isNaN(categoryId)) {
            return NextResponse.json({
                success: false,
                error: 'Invalid category ID',
            }, { status: 400 });
        }

        // Parse query parameters
        const gender = searchParams.get('gender') || undefined;
        const page = parseInt(searchParams.get('page') || '1');
        const pageSize = parseInt(searchParams.get('page_size') || '12');

        // Validate pagination
        const validPage = Math.max(1, page);
        const validPageSize = Math.min(Math.max(1, pageSize), 100);

        // Build the query with all related data
        // First, get the count with a separate query
        let countQuery = supabase
            .from('store_product')
            .select('id', { count: 'exact', head: true })
            .eq('category_id', categoryId)
            .eq('is_active', true);

        // Apply gender filter to count query if provided
        // Database uses "men", "women", "unisex" directly - no mapping needed
        if (gender) {
            const dbGender = gender.toLowerCase(); // Use directly: "men", "women", "unisex"
            countQuery = countQuery.eq('gender', dbGender);
        }

        const { count, error: countError } = await countQuery;

        if (countError) {
            console.error('Count query error:', countError);
        }

        // Build the main query for products
        let query = supabase
            .from('store_product')
            .select(`
        *,
        brand:store_brand(id, name, description),
        category:store_category(id, name, description),
        images:store_productimage(id, image, image_url, is_primary, alt_text, created_at),
        sizes:store_productsize(id, size, stock_quantity, is_available, created_at),
        colors:store_productcolor(id, color, color_code, created_at),
        types:store_producttype(id, type_name, created_at)
      `)
            .eq('category_id', categoryId)
            .eq('is_active', true);

        // Apply gender filter if provided
        // Database uses "men", "women", "unisex" directly - no mapping needed
        if (gender) {
            const dbGender = gender.toLowerCase(); // Use directly: "men", "women", "unisex"
            query = query.eq('gender', dbGender);
        }

        // Apply pagination
        const from = (validPage - 1) * validPageSize;
        const to = from + validPageSize - 1;
        query = query.range(from, to);

        const { data: products, error } = await query;

        if (error) {
            console.error('Database error:', error);
            return NextResponse.json({
                success: false,
                error: 'Failed to fetch products',
            }, { status: 500 });
        }

        // Calculate pagination info
        const totalCount = count || 0;
        const totalPages = Math.ceil(totalCount / validPageSize);
        const hasNext = validPage < totalPages;
        const hasPrevious = validPage > 1;

        // Transform products to match frontend expectations
        const transformedProducts = (products || []).map(product => {
            // Calculate discounted price and savings
            // Handle both string and number price formats
            const priceNum = typeof product.price === 'string' ? parseFloat(product.price) : Number(product.price);
            const discountAmount = (priceNum * product.discount) / 100;
            const discountedPrice = priceNum - discountAmount;
            const savings = discountAmount;

            // Find primary image
            const primaryImage = product.images?.find(img => img.is_primary) || product.images?.[0];

            return {
                id: product.id,
                unique_id: product.unique_id,
                name: product.name,
                price: product.price.toString(), // Convert to string as expected by frontend
                discount: product.discount,
                discounted_price: Math.round(discountedPrice * 100) / 100,
                savings: Math.round(savings * 100) / 100,
                description: product.description,
                brand: product.brand_id,
                brand_name: product.brand?.name || '',
                category: product.category_id,
                category_name: product.category?.name || '',
                gender: product.gender,
                size_and_fit: product.size_and_fit,
                look_after_me: product.look_after_me,
                origin_url: product.origin_url,
                is_active: product.is_active,
                images: product.images || [],
                sizes: product.sizes || [],
                colors: product.colors || [],
                types: product.types || [],
                average_rating: 0, // Default values since not in schema
                total_reviews: 0,
                total_views: 0,
                created_at: product.created_at,
                updated_at: product.updated_at,
                primary_image: primaryImage
            };
        });

        // Format response to match Django-style pagination
        const response = {
            count: totalCount,
            next: hasNext ? `${request.url.split('?')[0]}?page=${validPage + 1}&page_size=${validPageSize}${gender ? `&gender=${gender}` : ''}` : null,
            previous: hasPrevious ? `${request.url.split('?')[0]}?page=${validPage - 1}&page_size=${validPageSize}${gender ? `&gender=${gender}` : ''}` : null,
            results: transformedProducts
        };

        return NextResponse.json(response);

    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json({
            success: false,
            error: 'Internal server error',
        }, { status: 500 });
    }
}
