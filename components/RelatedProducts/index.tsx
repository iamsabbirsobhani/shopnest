import { ProductImage } from '@/types';
import ProductCard from '../ProductCard';

const getProduct = async (type: string, gender: string) => {
  const res = await fetch(
    `https://apistorehub.azurewebsites.net/api/products?sort=productName&filters[product_type][productTypeName][$eq]=${type}&filters[product_gender][GenderName][$eqi]=${gender}&populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
  );
  const product = await res.json();
  return product;
};

const getInventories = async (documentId: string) => {
  const res = await fetch(
    `https://apistorehub.azurewebsites.net/api/inventories?filters[product][documentId][$eq]=${documentId}&populate=*`,
  );
  const inventories = await res.json();
  return inventories;
};

export default async function RelatedProducts({
  type,
  gender,
  id,
}: {
  type: string;
  gender: string;
  id: string;
}) {
  const products = await getProduct(type, gender);

  // Fetch inventories for each product
  const productsWithInventories = await Promise.all(
    products.data.map(
      async (product: {
        id: string;
        documentId: string;
        productName: string;
        productPrice: number;
        productImages: ProductImage[];
      }) => {
        const inventories = await getInventories(product.documentId);
        return {
          ...product,
          inventories: inventories.data || [],
        };
      },
    ),
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5 text-gray-600">
      {productsWithInventories && productsWithInventories.length > 0 ? (
        productsWithInventories.map(
          (product: {
            id: string;
            documentId: string;
            productName: string;
            productPrice: number;
            productImages: ProductImage[];
            inventories: Array<{
              id: string;
              size: { sizeName: string; id: string };
              quantity: number;
            }>;
          }) =>
            product.documentId !== id ? (
              <ProductCard
                key={product.id}
                imgUrl={
                  product.productImages[1]?.formats?.small?.url ||
                  product.productImages[0]?.formats?.small?.url ||
                  ''
                }
                title={product.productName}
                price={product.productPrice}
                documentId={product.documentId}
                allImages={product.productImages.map(
                  (img: ProductImage) => img.formats?.small?.url || img.url,
                )}
                product={{
                  id: product.id,
                  documentId: product.documentId,
                  productName: product.productName,
                  productPrice: product.productPrice,
                  productImages: product.productImages,
                }}
                inventories={product.inventories}
              />
            ) : null,
        )
      ) : (
        <div className="col-span-full">
          <h1 className="text-center text-gray-600 mt-3 mb-3">
            No products found
          </h1>
        </div>
      )}
    </div>
  );
}
