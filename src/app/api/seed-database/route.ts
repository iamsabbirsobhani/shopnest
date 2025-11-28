import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();

        // Sample brands data
        const brands = [
            {
                name: 'Nike',
                description: 'Just Do It - Athletic wear and footwear',
                logo: 'https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                name: 'Adidas',
                description: 'Impossible is Nothing - Sports and lifestyle brand',
                logo: 'https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                name: 'Zara',
                description: 'Fast fashion for men and women',
                logo: 'https://logos-world.net/wp-content/uploads/2020/04/Zara-Logo.png',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                name: 'H&M',
                description: 'Fashion and quality at the best price',
                logo: 'https://logos-world.net/wp-content/uploads/2020/04/HM-Logo.png',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                name: 'Uniqlo',
                description: 'LifeWear - Simple, high-quality clothing',
                logo: 'https://logos-world.net/wp-content/uploads/2020/04/Uniqlo-Logo.png',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }
        ];

        // Sample categories data
        const categories = [
            {
                name: 'T-Shirts',
                description: 'Comfortable and stylish t-shirts for all occasions',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                name: 'Jeans',
                description: 'Classic and modern denim for every style',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                name: 'Dresses',
                description: 'Elegant dresses for women',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                name: 'Sneakers',
                description: 'Comfortable athletic and casual shoes',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                name: 'Jackets',
                description: 'Warm and stylish outerwear',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }
        ];

        // Insert brands
        console.log('Inserting brands...');
        const { data: insertedBrands, error: brandsError } = await supabase
            .from('store_brand')
            .insert(brands)
            .select('id, name');

        if (brandsError) {
            console.error('Brands insertion error:', brandsError);
            return NextResponse.json({
                success: false,
                error: 'Failed to insert brands',
                details: brandsError.message
            }, { status: 500 });
        }

        // Insert categories
        console.log('Inserting categories...');
        const { data: insertedCategories, error: categoriesError } = await supabase
            .from('store_category')
            .insert(categories)
            .select('id, name');

        if (categoriesError) {
            console.error('Categories insertion error:', categoriesError);
            return NextResponse.json({
                success: false,
                error: 'Failed to insert categories',
                details: categoriesError.message
            }, { status: 500 });
        }

        // Sample products data
        const products = [
            // Men's products
            {
                unique_id: 'PROD-MEN-001',
                name: 'Classic Cotton T-Shirt',
                price: 29.99,
                discount: 10,
                description: 'Comfortable 100% cotton t-shirt perfect for everyday wear',
                gender: 'male',
                size_and_fit: 'Regular fit, true to size',
                look_after_me: 'Machine wash cold, tumble dry low',
                origin_url: 'https://example.com/product/men-tshirt-001',
                is_active: true,
                brand_id: insertedBrands[0].id, // Nike
                category_id: insertedCategories[0].id, // T-Shirts
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                unique_id: 'PROD-MEN-002',
                name: 'Slim Fit Jeans',
                price: 79.99,
                discount: 15,
                description: 'Modern slim fit jeans with stretch for comfort',
                gender: 'male',
                size_and_fit: 'Slim fit, stretch denim',
                look_after_me: 'Machine wash cold, hang dry',
                origin_url: 'https://example.com/product/men-jeans-002',
                is_active: true,
                brand_id: insertedBrands[1].id, // Adidas
                category_id: insertedCategories[1].id, // Jeans
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                unique_id: 'PROD-MEN-003',
                name: 'Athletic Sneakers',
                price: 129.99,
                discount: 20,
                description: 'High-performance athletic sneakers for running and training',
                gender: 'male',
                size_and_fit: 'True to size, wide toe box',
                look_after_me: 'Spot clean with damp cloth, air dry',
                origin_url: 'https://example.com/product/men-sneakers-003',
                is_active: true,
                brand_id: insertedBrands[0].id, // Nike
                category_id: insertedCategories[3].id, // Sneakers
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            // Women's products
            {
                unique_id: 'PROD-WOMEN-001',
                name: 'Summer Floral Dress',
                price: 59.99,
                discount: 25,
                description: 'Light and breezy floral dress perfect for summer',
                gender: 'female',
                size_and_fit: 'Regular fit, midi length',
                look_after_me: 'Hand wash cold, hang dry',
                origin_url: 'https://example.com/product/women-dress-001',
                is_active: true,
                brand_id: insertedBrands[2].id, // Zara
                category_id: insertedCategories[2].id, // Dresses
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                unique_id: 'PROD-WOMEN-002',
                name: 'High-Waist Jeans',
                price: 69.99,
                discount: 10,
                description: 'Trendy high-waist jeans with a flattering fit',
                gender: 'female',
                size_and_fit: 'High waist, slim fit',
                look_after_me: 'Machine wash cold, hang dry',
                origin_url: 'https://example.com/product/women-jeans-002',
                is_active: true,
                brand_id: insertedBrands[3].id, // H&M
                category_id: insertedCategories[1].id, // Jeans
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                unique_id: 'PROD-WOMEN-003',
                name: 'Casual Sneakers',
                price: 89.99,
                discount: 15,
                description: 'Comfortable casual sneakers for everyday wear',
                gender: 'female',
                size_and_fit: 'True to size, comfortable fit',
                look_after_me: 'Spot clean with damp cloth, air dry',
                origin_url: 'https://example.com/product/women-sneakers-003',
                is_active: true,
                brand_id: insertedBrands[1].id, // Adidas
                category_id: insertedCategories[3].id, // Sneakers
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            // Unisex products
            {
                unique_id: 'PROD-UNISEX-001',
                name: 'Denim Jacket',
                price: 99.99,
                discount: 30,
                description: 'Classic denim jacket for both men and women',
                gender: 'unisex',
                size_and_fit: 'Regular fit, classic style',
                look_after_me: 'Machine wash cold, hang dry',
                origin_url: 'https://example.com/product/unisex-jacket-001',
                is_active: true,
                brand_id: insertedBrands[4].id, // Uniqlo
                category_id: insertedCategories[4].id, // Jackets
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }
        ];

        // Insert products
        console.log('Inserting products...');
        const { data: insertedProducts, error: productsError } = await supabase
            .from('store_product')
            .insert(products)
            .select('id, name, unique_id');

        if (productsError) {
            console.error('Products insertion error:', productsError);
            return NextResponse.json({
                success: false,
                error: 'Failed to insert products',
                details: productsError.message
            }, { status: 500 });
        }

        // Add some sample images for products
        const productImages = [];
        insertedProducts.forEach((product, index) => {
            productImages.push({
                product_id: product.id,
                image_url: `https://picsum.photos/400/600?random=${index + 1}`,
                is_primary: true,
                alt_text: `${product.name} - Main image`,
                created_at: new Date().toISOString()
            });
            // Add a secondary image
            productImages.push({
                product_id: product.id,
                image_url: `https://picsum.photos/400/600?random=${index + 100}`,
                is_primary: false,
                alt_text: `${product.name} - Secondary image`,
                created_at: new Date().toISOString()
            });
        });

        // Insert product images
        console.log('Inserting product images...');
        const { error: imagesError } = await supabase
            .from('store_productimage')
            .insert(productImages);

        if (imagesError) {
            console.error('Images insertion error:', imagesError);
            // Don't fail the whole operation for images
        }

        // Add some sample sizes for products
        const productSizes = [];
        const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
        insertedProducts.forEach((product) => {
            sizes.forEach((size) => {
                productSizes.push({
                    product_id: product.id,
                    size: size,
                    stock_quantity: Math.floor(Math.random() * 20) + 1,
                    is_available: true,
                    created_at: new Date().toISOString()
                });
            });
        });

        // Insert product sizes
        console.log('Inserting product sizes...');
        const { error: sizesError } = await supabase
            .from('store_productsize')
            .insert(productSizes);

        if (sizesError) {
            console.error('Sizes insertion error:', sizesError);
            // Don't fail the whole operation for sizes
        }

        return NextResponse.json({
            success: true,
            message: 'Database seeded successfully!',
            data: {
                brands: insertedBrands.length,
                categories: insertedCategories.length,
                products: insertedProducts.length,
                images: productImages.length,
                sizes: productSizes.length
            }
        });

    } catch (error) {
        console.error('Database seeding error:', error);
        return NextResponse.json({
            success: false,
            error: 'Internal server error',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
