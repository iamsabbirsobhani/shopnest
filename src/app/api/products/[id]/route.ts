import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { Product, ApiResponse, UpdateProductRequest } from '../types';

// GET /api/products/[id] - Get a single product by ID
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const supabase = await createClient();

        // Validate ID
        const productId = parseInt(id);
        if (isNaN(productId)) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Invalid product ID',
            }, { status: 400 });
        }

        const { data: product, error } = await supabase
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
            .eq('id', productId)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                return NextResponse.json<ApiResponse<null>>({
                    success: false,
                    error: 'Product not found',
                }, { status: 404 });
            }

            console.error('Database error:', error);
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Failed to fetch product',
            }, { status: 500 });
        }

        // Transform product to match frontend expectations (same as list endpoint)
        const priceNum = typeof product.price === 'string' ? parseFloat(product.price) : Number(product.price);
        const discountAmount = (priceNum * product.discount) / 100;
        const discountedPrice = priceNum - discountAmount;
        const savings = discountAmount;

        // Find primary image
        const primaryImage = product.images?.find((img: any) => img.is_primary) || product.images?.[0];

        const transformedProduct = {
            id: product.id,
            unique_id: product.unique_id,
            name: product.name,
            price: product.price.toString(),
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
            average_rating: 0,
            total_reviews: 0,
            total_views: 0,
            created_at: product.created_at,
            updated_at: product.updated_at,
            primary_image: primaryImage
        };

        return NextResponse.json<ApiResponse<Product>>({
            success: true,
            data: transformedProduct,
        }, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json<ApiResponse<null>>({
            success: false,
            error: 'Internal server error',
        }, { status: 500 });
    }
}

// PUT /api/products/[id] - Update a product
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const supabase = await createClient();
        const body: UpdateProductRequest = await request.json();

        // Validate ID
        const productId = parseInt(id);
        if (isNaN(productId)) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Invalid product ID',
            }, { status: 400 });
        }

        // Check if product exists
        const { data: existingProduct } = await supabase
            .from('store_product')
            .select('id')
            .eq('id', productId)
            .single();

        if (!existingProduct) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Product not found',
            }, { status: 404 });
        }

        // Validate data if provided
        if (body.price !== undefined && body.price < 0) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Price must be non-negative',
            }, { status: 400 });
        }

        if (body.discount !== undefined && body.discount < 0) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Discount must be non-negative',
            }, { status: 400 });
        }

        if (body.gender && !['male', 'female', 'unisex'].includes(body.gender.toLowerCase())) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Gender must be male, female, or unisex',
            }, { status: 400 });
        }

        // Check unique_id uniqueness if being updated
        if (body.unique_id) {
            const { data: duplicateProduct } = await supabase
                .from('store_product')
                .select('id')
                .eq('unique_id', body.unique_id)
                .neq('id', productId)
                .single();

            if (duplicateProduct) {
                return NextResponse.json<ApiResponse<null>>({
                    success: false,
                    error: 'Product with this unique_id already exists',
                }, { status: 409 });
            }
        }

        // Verify brand exists if being updated
        if (body.brand_id) {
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
        }

        // Verify category exists if being updated
        if (body.category_id) {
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
        }

        // Update the product
        const updateData = {
            ...body,
            updated_at: new Date().toISOString(),
        };

        const { data: product, error } = await supabase
            .from('store_product')
            .update(updateData)
            .eq('id', productId)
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
                error: 'Failed to update product',
            }, { status: 500 });
        }

        return NextResponse.json<ApiResponse<Product>>({
            success: true,
            data: product,
            message: 'Product updated successfully',
        });

    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json<ApiResponse<null>>({
            success: false,
            error: 'Internal server error',
        }, { status: 500 });
    }
}

// DELETE /api/products/[id] - Delete a product
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const supabase = await createClient();

        // Validate ID
        const productId = parseInt(id);
        if (isNaN(productId)) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Invalid product ID',
            }, { status: 400 });
        }

        // Check if product exists
        const { data: existingProduct } = await supabase
            .from('store_product')
            .select('id, name')
            .eq('id', productId)
            .single();

        if (!existingProduct) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Product not found',
            }, { status: 404 });
        }

        // Delete the product
        const { error } = await supabase
            .from('store_product')
            .delete()
            .eq('id', productId);

        if (error) {
            console.error('Database error:', error);
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Failed to delete product',
            }, { status: 500 });
        }

        return NextResponse.json<ApiResponse<null>>({
            success: true,
            message: `Product "${existingProduct.name}" deleted successfully`,
        });

    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json<ApiResponse<null>>({
            success: false,
            error: 'Internal server error',
        }, { status: 500 });
    }
}

