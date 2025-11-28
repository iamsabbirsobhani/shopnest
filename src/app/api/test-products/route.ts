import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

// GET /api/test-products - Test products query with detailed debugging
export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();
        const { searchParams } = new URL(request.url);
        const gender = searchParams.get('gender') || undefined;

        console.log('[TEST] Testing products API with gender:', gender);

        // 1. Get total products count (no filters)
        const { count: totalCount, error: totalError } = await supabase
            .from('store_product')
            .select('id', { count: 'exact', head: true });

        // 2. Get active products count (no gender filter)
        const { count: activeCount, error: activeError } = await supabase
            .from('store_product')
            .select('id', { count: 'exact', head: true })
            .eq('is_active', true);

        // 3. Get sample products to see what gender values exist
        const { data: sampleProducts, error: sampleError } = await supabase
            .from('store_product')
            .select('id, name, gender, is_active, category_id')
            .limit(10);

        // 4. Get unique gender values
        const { data: allProducts, error: allError } = await supabase
            .from('store_product')
            .select('gender, is_active')
            .limit(1000);

        const genderStats: { [key: string]: { total: number; active: number; inactive: number } } = {};
        if (allProducts) {
            allProducts.forEach((p: any) => {
                const g = p.gender || 'unknown';
                if (!genderStats[g]) {
                    genderStats[g] = { total: 0, active: 0, inactive: 0 };
                }
                genderStats[g].total++;
                if (p.is_active === true) {
                    genderStats[g].active++;
                } else {
                    genderStats[g].inactive++;
                }
            });
        }

        // 5. Test the actual query we're using
        let testQuery = supabase
            .from('store_product')
            .select('id, name, gender, is_active')
            .limit(5);

        if (gender) {
            const genderMapping: { [key: string]: string } = {
                'men': 'male',
                'women': 'female',
                'male': 'male',
                'female': 'female',
                'unisex': 'unisex'
            };
            const dbGender = genderMapping[gender.toLowerCase()] || gender.toLowerCase();
            console.log('[TEST] Gender mapping:', { input: gender, mapped: dbGender });
            testQuery = testQuery.eq('gender', dbGender);
        }

        // Test with is_active filter
        const { data: testWithActive, count: countWithActive, error: testActiveError } = await testQuery
            .eq('is_active', true);

        // Test without is_active filter
        const { data: testWithoutActive, count: countWithoutActive, error: testInactiveError } = await testQuery;

        // 6. Test with exact gender value if provided
        let exactGenderTest: any = null;
        if (gender) {
            const genderMapping: { [key: string]: string } = {
                'men': 'male',
                'women': 'female',
                'male': 'male',
                'female': 'female',
                'unisex': 'unisex'
            };
            const dbGender = genderMapping[gender.toLowerCase()] || gender.toLowerCase();

            const { data: exactData, count: exactCount, error: exactError } = await supabase
                .from('store_product')
                .select('id, name, gender, is_active', { count: 'exact' })
                .eq('gender', dbGender)
                .limit(10);

            exactGenderTest = {
                gender: dbGender,
                count: exactCount,
                products: exactData,
                error: exactError?.message
            };
        }

        return NextResponse.json({
            success: true,
            debug: {
                totalProducts: totalCount || 0,
                activeProducts: activeCount || 0,
                inactiveProducts: (totalCount || 0) - (activeCount || 0),
                errors: {
                    total: totalError?.message,
                    active: activeError?.message,
                    sample: sampleError?.message,
                    all: allError?.message
                }
            },
            sampleProducts: sampleProducts || [],
            genderStatistics: genderStats,
            testQueries: {
                withActiveFilter: {
                    count: countWithActive || 0,
                    products: testWithActive || [],
                    error: testActiveError?.message
                },
                withoutActiveFilter: {
                    count: countWithoutActive || 0,
                    products: testWithoutActive || [],
                    error: testInactiveError?.message
                },
                exactGenderTest: exactGenderTest
            },
            recommendations: {
                hasProducts: (totalCount || 0) > 0,
                hasActiveProducts: (activeCount || 0) > 0,
                shouldRemoveActiveFilter: (activeCount || 0) === 0 && (totalCount || 0) > 0,
                genderValuesFound: Object.keys(genderStats),
                suggestedFix: (activeCount || 0) === 0 && (totalCount || 0) > 0
                    ? 'All products are inactive. Consider removing is_active filter or updating products to be active.'
                    : (totalCount || 0) === 0
                        ? 'No products in database. Seed the database first.'
                        : 'Products exist and some are active.'
            }
        });

    } catch (error) {
        console.error('[TEST] API error:', error);
        return NextResponse.json({
            success: false,
            error: 'Internal server error',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}

