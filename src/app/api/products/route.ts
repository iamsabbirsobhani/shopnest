import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { Product, ProductFilters, PaginationParams, ProductResponse, ApiResponse, CreateProductRequest } from './types';

// GET /api/products - Get all products with filtering and pagination
export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();
        const { searchParams } = new URL(request.url);

        // Parse query parameters (matching frontend expectations)
        const gender = searchParams.get('gender') || undefined;
        const page = parseInt(searchParams.get('page') || '1');
        const pageSize = parseInt(searchParams.get('page_size') || '12');

        console.log('[API] Products request:', { gender, page, pageSize });

        // Validate pagination
        const validPage = Math.max(1, page);
        const validPageSize = Math.min(Math.max(1, pageSize), 100);

        // Build the query with all related data
        // First, get the count with a separate query
        let countQuery = supabase
            .from('store_product')
            .select('id', { count: 'exact', head: true })
            .eq('is_active', true);

        // Apply gender filter to count query if provided
        // Database uses "men", "women", "unisex" directly - no mapping needed
        if (gender) {
            const dbGender = gender.toLowerCase(); // Use directly: "men", "women", "unisex"
            console.log('[API] Gender filter:', { input: gender, query: dbGender });
            countQuery = countQuery.eq('gender', dbGender);
        }

        const { count, error: countError } = await countQuery;

        console.log('[API] Count query result:', { count, error: countError?.message });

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

        console.log('[API] Products query result:', {
            count: products?.length || 0,
            error: error?.message,
            firstProduct: products?.[0]?.name || 'none'
        });

        if (error) {
            console.error('Database error:', error);
            return NextResponse.json({
                success: false,
                error: 'Failed to fetch products',
                details: error.message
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

        console.log('[API] Final response:', {
            count: totalCount,
            resultsCount: transformedProducts.length,
            hasNext,
            hasPrevious
        });

        return NextResponse.json(response);

    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json({
            success: false,
            error: 'Internal server error',
        }, { status: 500 });
    }
}

// POST /api/products - Create a new product
export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        const body: CreateProductRequest = await request.json();

        // Validate required fields
        const requiredFields = [
            'unique_id', 'name', 'price', 'discount', 'description',
            'gender', 'size_and_fit', 'look_after_me', 'origin_url',
            'brand_id', 'category_id'
        ];

        for (const field of requiredFields) {
            if (!(field in body) || body[field as keyof CreateProductRequest] === undefined) {
                return NextResponse.json<ApiResponse<null>>({
                    success: false,
                    error: `Missing required field: ${field}`,
                }, { status: 400 });
            }
        }

        // Validate data types and constraints
        if (body.price < 0) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Price must be non-negative',
            }, { status: 400 });
        }

        if (body.discount < 0) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Discount must be non-negative',
            }, { status: 400 });
        }

        if (!['male', 'female', 'unisex'].includes(body.gender.toLowerCase())) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Gender must be male, female, or unisex',
            }, { status: 400 });
        }

        // Check if unique_id already exists
        const { data: existingProduct } = await supabase
            .from('store_product')
            .select('id')
            .eq('unique_id', body.unique_id)
            .single();

        if (existingProduct) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Product with this unique_id already exists',
            }, { status: 409 });
        }

        // Verify brand and category exist
        const { data: brand } = await supabase
            .from('store_brand')
            .select('id')
            .eq('id', body.brand_id)
            .single();

        if (!brand) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Brand not found',
            }, { status: 404 });
        }

        const { data: category } = await supabase
            .from('store_category')
            .select('id')
            .eq('id', body.category_id)
            .single();

        if (!category) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Category not found',
            }, { status: 404 });
        }

        // Create the product
        const { data: product, error } = await supabase
            .from('store_product')
            .insert([{
                ...body,
                is_active: body.is_active ?? true,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            }])
            .select(`
        *,
        brand:store_brand(id, name),
        category:store_category(id, name)
      `)
            .single();

        if (error) {
            console.error('Database error:', error);
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Failed to create product',
            }, { status: 500 });
        }

        return NextResponse.json<ApiResponse<Product>>({
            success: true,
            data: product,
            message: 'Product created successfully',
        }, { status: 201 });

    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json<ApiResponse<null>>({
            success: false,
            error: 'Internal server error',
        }, { status: 500 });
    }
}
