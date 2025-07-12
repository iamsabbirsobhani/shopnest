import ProductContainer from '@/components/ProductContainer';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ gender: string; category: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gender, category } = await params;
  const genderDisplay =
    gender === 'men' ? 'Men' : gender === 'women' ? 'Women' : 'Unisex';
  const categoryDisplay = category.charAt(0).toUpperCase() + category.slice(1);

  return {
    title: `${categoryDisplay} - ${genderDisplay} | Buy More`,
    description: `Shop ${categoryDisplay} for ${genderDisplay.toLowerCase()} at Buy More. Find the latest styles and trends.`,
  };
}

export default async function CategoryProducts({ params }: Props) {
  const { gender, category } = await params;

  return (
    <div>
      <ProductContainer
        gender={
          gender === 'men' ? 'Male' : gender === 'women' ? 'Female' : 'Unisex'
        }
        category={category}
        showCategoryFilter={true}
      />
    </div>
  );
}
