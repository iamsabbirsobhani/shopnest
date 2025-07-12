import Accordion from '@mui/joy/Accordion';
import AccordionDetails from '@mui/joy/AccordionDetails';
import AccordionGroup from '@mui/joy/AccordionGroup';
import AccordionSummary from '@mui/joy/AccordionSummary';
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import ProductImageViewer from '@/components/ProductImageViewer';
import Breadcrumbs from '@mui/joy/Breadcrumbs';
import Link from '@mui/joy/Link';
import Typography from '@mui/joy/Typography';
import HomeIcon from '@mui/icons-material/Home';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import StarIcon from '@mui/icons-material/Star';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SecurityIcon from '@mui/icons-material/Security';
import RefreshIcon from '@mui/icons-material/Refresh';
import RelatedProducts from '@/components/RelatedProducts';
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: Promise<{ documentid: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const productDocumentID = (await params).documentid;

  const product = await getProduct(productDocumentID);

  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: product.data[0].productName + ' | Buy More',
    description: product.data[0].ProductDescriptions.map(
      (item: { type: string; children: [{ text: string }] }) =>
        item.children.map((child: { text: string }) => child.text).join(' '),
    ),
    openGraph: {
      title: product.data[0].productName + ' | Buy More',
      description: product.data[0].ProductDescriptions.map(
        (item: { type: string; children: [{ text: string }] }) =>
          item.children.map((child: { text: string }) => child.text).join(' '),
      ),
      images: [
        product.data[0].productImages[0].formats.small.url,
        ...previousImages,
      ],
    },
  };
}

const getProduct = async (documentId: string) => {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';
  const res = await fetch(
    `${baseUrl}/api/products?filters[documentId][$eq]=${documentId}&populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
  );
  const product = await res.json();
  return product;
};
const getInventories = async (documentId: string) => {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';
  const res = await fetch(
    `${baseUrl}/api/inventories?filters[product][documentId][$eq]=${documentId}&populate=*`,
  );
  const product = await res.json();
  return product;
};

export default async function ProductDetails({ params }: Props) {
  const productDocumentID = (await params).documentid;
  const product = await getProduct(productDocumentID);
  const inventories = await getInventories(productDocumentID);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile-first responsive container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Enhanced Breadcrumbs - Mobile optimized */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <Breadcrumbs
            aria-label="breadcrumbs"
            separator={<ChevronRightIcon fontSize="small" />}
            sx={{
              '--Breadcrumbs-gap': '4px',
              '--Breadcrumbs-separatorColor': '#9CA3AF',
              '@media (min-width: 640px)': {
                '--Breadcrumbs-gap': '8px',
              },
            }}
            className="text-xs sm:text-sm"
          >
            <Link
              color="primary"
              href="/"
              className="hover:text-green-600 transition-colors duration-200"
            >
              <div className="flex items-center text-gray-600 hover:text-green-600">
                <HomeIcon
                  fontSize="small"
                  className="w-3 h-3 sm:w-4 sm:h-4 mr-1"
                />
                <span className="hidden sm:inline">Buy More</span>
                <span className="sm:hidden">Home</span>
              </div>
            </Link>

            <Link
              color="primary"
              href={
                product &&
                product.data[0].product_gender.GenderName === 'Female'
                  ? '/products/women'
                  : '/products/men'
              }
              className="hover:text-green-600 transition-colors duration-200"
            >
              <span className="text-gray-600 hover:text-green-600">
                {product &&
                product.data[0].product_gender.GenderName === 'Female'
                  ? 'Women'
                  : product.data[0].product_gender.GenderName === 'Male'
                  ? 'Men'
                  : product.data[0].product_gender.GenderName}
              </span>
            </Link>

            <Link
              color="primary"
              href={`/products/${
                product &&
                product.data[0].product_gender.GenderName === 'Female'
                  ? 'women'
                  : 'men'
              }/${product.data[0].product_type.productTypeName.toLowerCase()}`}
              className="hover:text-green-600 transition-colors duration-200"
            >
              <span className="text-gray-600 hover:text-green-600 capitalize">
                {product.data[0].product_type.productTypeName}
              </span>
            </Link>

            <Typography>
              <span className="font-medium text-gray-900 break-words line-clamp-1">
                {product.data[0].productName.slice(0, 40)}{' '}
                {product.data[0].productName.length > 40 ? '...' : ''}
              </span>
            </Typography>
          </Breadcrumbs>
        </div>

        {/* Main Product Section - Responsive layout */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Mobile: Stacked layout, Desktop: Side-by-side */}
          <div className="flex flex-col lg:flex-row">
            {/* Product Images - Responsive sizing */}
            <section className="w-full lg:w-3/5 p-3 sm:p-4 md:p-6 lg:p-8">
              <ProductImageViewer product={product.data} />
            </section>

            {/* Product Info - Responsive padding and typography */}
            <section className="w-full lg:w-2/5 p-3 sm:p-4 md:p-6 lg:p-8 lg:border-l lg:border-gray-200">
              {/* Product Header - Mobile optimized */}
              <div className="mb-4 sm:mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon
                        key={star}
                        className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <span className="text-xs sm:text-sm text-gray-500">
                    (24 reviews)
                  </span>
                </div>

                <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900 mb-2 leading-tight">
                  {product.data[0].productName}
                </h1>

                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                    ${product.data[0].productPrice}
                  </span>
                  <span className="text-base sm:text-lg text-gray-500 line-through">
                    $89.99
                  </span>
                  <span className="text-xs sm:text-sm bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                    Save 20%
                  </span>
                </div>
              </div>

              {/* Size Selection - Mobile optimized */}
              <div className="mb-4 sm:mb-6">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <label className="text-sm font-semibold text-gray-900">
                    Select Size
                  </label>
                  <button className="text-xs sm:text-sm text-green-600 hover:text-green-700 font-medium">
                    Size Guide
                  </button>
                </div>
                <Select
                  color="neutral"
                  disabled={false}
                  placeholder="Choose your size"
                  size="md"
                  variant="outlined"
                  className="w-full"
                >
                  {inventories.data.map(
                    (inventory: {
                      id: string;
                      size: { sizeName: string; id: string };
                      quantity: number;
                    }) => (
                      <Option
                        key={inventory.id}
                        value={inventory.size.sizeName}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="text-sm sm:text-base">
                            {inventory.size.sizeName}
                          </span>
                          <span className="text-xs sm:text-sm text-gray-500">
                            {inventory.quantity} in stock
                          </span>
                        </div>
                      </Option>
                    ),
                  )}
                </Select>
              </div>

              {/* Action Buttons - Mobile optimized */}
              <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 text-sm sm:text-base">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                    />
                  </svg>
                  Add to Bag
                </button>

                <div className="flex gap-2 sm:gap-3">
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 sm:py-3 px-3 sm:px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    <span className="hidden sm:inline">Wishlist</span>
                    <span className="sm:hidden">Save</span>
                  </button>

                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 sm:py-3 px-3 sm:px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                      />
                    </svg>
                    <span className="hidden sm:inline">Share</span>
                    <span className="sm:hidden">Share</span>
                  </button>
                </div>
              </div>

              {/* Trust Badges - Mobile optimized */}
              <div className="border-t border-gray-200 pt-4 sm:pt-6">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                    <LocalShippingIcon className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                    <span>Free shipping on orders over $50</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                    <SecurityIcon className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                    <span>Secure payment & data protection</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                    <RefreshIcon className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                    <span>30-day easy returns</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Product Details Accordion - Mobile optimized */}
        <div className="mt-6 sm:mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 sm:p-6 lg:p-8">
            <AccordionGroup
              sx={{
                maxWidth: '100%',
                '--AccordionPanel-padding': '0px',
              }}
            >
              <Accordion defaultExpanded>
                <AccordionSummary className="text-base sm:text-lg font-semibold text-gray-900">
                  Product Details
                </AccordionSummary>
                <AccordionDetails>
                  <div className="pt-3 sm:pt-4">
                    {product.data.map(
                      (product: {
                        id: string;
                        documentId: string;
                        productName: string;
                        productPrice: number;
                        ProductDescriptions: { children: { text: string }[] }[];
                      }) => (
                        <div
                          key={product.id}
                          className="prose prose-gray max-w-none"
                        >
                          {product.ProductDescriptions.map(
                            (description: { children: { text: string }[] }) =>
                              description.children.map(
                                (child: { text: string }, index: number) => (
                                  <p
                                    key={index}
                                    className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"
                                  >
                                    {child.text}
                                  </p>
                                ),
                              ),
                          )}
                        </div>
                      ),
                    )}
                  </div>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary className="text-base sm:text-lg font-semibold text-gray-900">
                  Brand
                </AccordionSummary>
                <AccordionDetails>
                  <div className="pt-3 sm:pt-4">
                    {product.data[0].productBrand.map(
                      (
                        brand: { id: string; children: { text: string }[] },
                        index: number,
                      ) => (
                        <p
                          key={index}
                          className="text-sm sm:text-base text-gray-700"
                        >
                          {brand.children.map(
                            (child: { text: string }, index: number) => (
                              <span key={index}>{child.text}</span>
                            ),
                          )}
                        </p>
                      ),
                    )}
                  </div>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary className="text-base sm:text-lg font-semibold text-gray-900">
                  Size & Fit
                </AccordionSummary>
                <AccordionDetails>
                  <div className="pt-3 sm:pt-4">
                    {product.data.map(
                      (product: {
                        id: string;
                        documentId: string;
                        productName: string;
                        productPrice: number;
                        productSizeAndFit: {
                          children: { text: string }[];
                        }[];
                      }) => (
                        <ul
                          key={product.id}
                          className="list-disc list-inside space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-700"
                        >
                          {product.productSizeAndFit.map(
                            (sizeAndFit: { children: { text: string }[] }) =>
                              sizeAndFit.children.map(
                                (child: { text: string }, index: number) => (
                                  <li key={index}>{child.text}</li>
                                ),
                              ),
                          )}
                        </ul>
                      ),
                    )}
                  </div>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary className="text-base sm:text-lg font-semibold text-gray-900">
                  Care Instructions
                </AccordionSummary>
                <AccordionDetails>
                  <div className="pt-3 sm:pt-4">
                    {product.data.map(
                      (product: {
                        id: string;
                        documentId: string;
                        productName: string;
                        productPrice: number;
                        productLookAfterMe: {
                          children: { text: string }[];
                        }[];
                      }) => (
                        <p
                          key={product.id}
                          className="text-sm sm:text-base text-gray-700 leading-relaxed"
                        >
                          {product.productLookAfterMe.map(
                            (lookAfterMe: { children: { text: string }[] }) =>
                              lookAfterMe.children.map(
                                (child: { text: string }, index: number) => (
                                  <span key={index}>{child.text} </span>
                                ),
                              ),
                          )}
                        </p>
                      ),
                    )}
                  </div>
                </AccordionDetails>
              </Accordion>
            </AccordionGroup>
          </div>
        </div>

        {/* Related Products - Mobile optimized */}
        <section className="mt-8 sm:mt-12">
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">
              You might also like
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Discover more products that match your style
            </p>
          </div>
          <RelatedProducts
            gender={product.data[0].product_gender.GenderName}
            type={product.data[0].product_type.productTypeName}
            id={product.data[0].documentId}
          />
        </section>
      </div>
    </div>
  );
}
