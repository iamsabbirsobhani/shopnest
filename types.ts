export type ProductImage = {
    id: number;
    documentId: string;
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: {
        small?: {
            ext: string;
            url: string;
            hash: string;
            mime: string;
            name: string;
            path: string | null;
            size: number;
            width: number;
            height: number;
            sizeInBytes: number;
            provider_metadata: {
                public_id: string;
                resource_type: string;
            };
        };
        medium?: {
            ext: string;
            url: string;
            hash: string;
            mime: string;
            name: string;
            path: string | null;
            size: number;
            width: number;
            height: number;
            sizeInBytes: number;
            provider_metadata: {
                public_id: string;
                resource_type: string;
            };
        };
        large?: {
            ext: string;
            url: string;
            hash: string;
            mime: string;
            name: string;
            path: string | null;
            size: number;
            width: number;
            height: number;
            sizeInBytes: number;
            provider_metadata: {
                public_id: string;
                resource_type: string;
            };
        };
        thumbnail?: {
            ext: string;
            url: string;
            hash: string;
            mime: string;
            name: string;
            path: string | null;
            size: number;
            width: number;
            height: number;
            sizeInBytes: number;
            provider_metadata: {
                public_id: string;
                resource_type: string;
            };
        };
    };
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: string | null;
    provider: string;
    provider_metadata: {
        public_id: string;
        resource_type: string;
    };
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
};

export type Product = {
    id: string;
    documentId: string;
    productName: string;
    productPrice: number;
    productImages: ProductImage[];
    ProductDescriptions: { children: { text: string }[] }[];
    productBrand: { id: string; children: { text: string }[] }[];
    productSizeAndFit: { children: { text: string }[] }[];
    productLookAfterMe: { children: { text: string }[] }[];
    product_type?: {
        id: string;
        productTypeName: string;
    };
    product_gender?: {
        id: string;
        GenderName: string;
    };
};

export type Size = {
    id: string;
    sizeName: string;
};

export type Inventory = {
    id: string;
    quantity: number;
    size: Size;
};

export type ProductResponse = {
    data: Product[];
};

export type InventoryResponse = {
    data: Inventory[];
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

