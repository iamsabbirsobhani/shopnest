// Product-related TypeScript interfaces

export interface Product {
    id: number;
    unique_id: string;
    name: string;
    price: number;
    discount: number;
    description: string;
    gender: string;
    size_and_fit: string;
    look_after_me: string;
    origin_url: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    brand_id: number;
    category_id: number;
    // Optional relations
    brand?: Brand;
    category?: Category;
}

export interface Brand {
    id: number;
    name: string;
    // Add other brand fields as needed
}

export interface Category {
    id: number;
    name: string;
    // Add other category fields as needed
}

export interface CreateProductRequest {
    unique_id: string;
    name: string;
    price: number;
    discount: number;
    description: string;
    gender: string;
    size_and_fit: string;
    look_after_me: string;
    origin_url: string;
    is_active: boolean;
    brand_id: number;
    category_id: number;
}

export interface UpdateProductRequest {
    unique_id?: string;
    name?: string;
    price?: number;
    discount?: number;
    description?: string;
    gender?: string;
    size_and_fit?: string;
    look_after_me?: string;
    origin_url?: string;
    is_active?: boolean;
    brand_id?: number;
    category_id?: number;
}

export interface ProductFilters {
    gender?: string;
    brand_id?: number;
    category_id?: number;
    is_active?: boolean;
    min_price?: number;
    max_price?: number;
    search?: string;
}

export interface PaginationParams {
    page?: number;
    limit?: number;
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
}

export interface ProductResponse {
    data: Product[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        total_pages: number;
    };
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

