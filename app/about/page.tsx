import About from '@/components/sections/about';
import Footer from '@/components/sections/homepage/hero/footer';
import { getHotels, getWebsite } from '@/functions/get';
import { Hotel, Website } from '@/lib/interface';

export default async function Page() {
  const hotels: Hotel[] = await getHotels();
  const website: Website = await getWebsite();
  return (
    <>
      <About />
      <Footer website={website} hotels={hotels} />
    </>
  );
}
