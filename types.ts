// New Django API Types
export type ProductImage = {
    id: number;
    image: string | null;
    image_url: string;
    image_source: string;
    is_primary: boolean;
    alt_text: string;
    created_at: string;
};

export type ProductSize = {
    id: number;
    size: string;
    stock_quantity: number;
    is_available: boolean;
    created_at: string;
};

export type ProductColor = {
    id: number;
    color: string;
    color_code: string;
    created_at: string;
};

export type ProductType = {
    id: number;
    type_name: string;
    created_at: string;
};

export type ProductBrand = {
    id: number;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
};

export type ProductCategory = {
    id: number;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
};

export type Product = {
    id: number;
    unique_id: string;
    name: string;
    price: string;
    discount: number;
    discounted_price: number;
    savings: number;
    description: string;
    brand: number;
    brand_name: string;
    category: number;
    category_name: string;
    gender: string;
    size_and_fit: string;
    look_after_me: string;
    origin_url: string;
    is_active: boolean;
    images: ProductImage[];
    sizes: ProductSize[];
    colors: ProductColor[];
    types: ProductType[];
    average_rating: number;
    total_reviews: number;
    total_views: number;
    created_at: string;
    updated_at: string;
    primary_image?: ProductImage;
};

// API Response Types
export type ProductResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Product[];
};

export type ProductDetailResponse = Product;

export type CategoryResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: ProductCategory[];
};

export type BrandResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: ProductBrand[];
};

export type WishlistItem = {
    id: string;
    productId: string;
    productName: string;
    productPrice: number;
    productImage: string;
    productType: string;
    productGender: string;
    addedAt: string;
    isInStock: boolean;
    availableSizes: string[];
};

export type OrderItem = {
    id: string;
    productId: string;
    productName: string;
    productPrice: number;
    productImage: string;
    quantity: number;
    size: string;
    color?: string;
};

export type Order = {
    id: string;
    orderNumber: string;
    orderDate: string;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
    totalAmount: number;
    shippingAddress: string;
    billingAddress: string;
    paymentMethod: string;
    trackingNumber?: string;
    estimatedDelivery?: string;
    items: OrderItem[];
};

