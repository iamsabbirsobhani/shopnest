import HeroSection from '@/components/HeroSection';
import { createClient } from '@/utils/supabase/server';

export default async function Home() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  return (
    <div className="">
      <main className="">
        <p>Hello {data?.user?.email}</p>
        <HeroSection />
      </main>
    </div>
  );
}
