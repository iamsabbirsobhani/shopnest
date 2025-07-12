import ProductContainer from '@/components/ProductContainer';
type Props = {
  params: Promise<{ gender: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
export default async function Products({ params }: Props) {
  const gender = (await params).gender;

  return (
    <div>
      <ProductContainer
        gender={
          gender === 'men' ? 'Male' : gender === 'women' ? 'Female' : 'Unisex'
        }
        showCategoryFilter={true}
      />
    </div>
  );
}
