'use client';
import { Hotel } from '@/lib/interface';
import { cn, Image } from '@nextui-org/react';

interface Props {
  hotel: Hotel;
}

const AboutUsMap: Record<string, string> = {
  seraibagh:
    'Seraibagh, in the heart of Ranthambore, is a perfect blend of luxury and nature. The property offers a cozy retreat with modern amenities and the chance to experience the thrill of safaris in the famous Ranthambore National Park. With a mix of nature, local culture, and comfort, Seraibagh is the ideal place to relax and explore.',
  riverwalk:
    'Riverwalk, located in the beautiful Jim Corbett, is a peaceful getaway surrounded by nature. Overlooking the river, it offers guests a chance to relax in a calm environment while being close to the wild beauty of Corbett National Park. Whether you want to enjoy a peaceful time or go on an exciting safari, Riverwalk provides the perfect balance of comfort and adventure.',
  'winged-villa':
    'Winged Villa, situated in the scenic Bhimtal, is a peaceful retreat offering breathtaking views of the lake and lush greenery. It provides a calm environment to relax and enjoy the beauty of nature while being close to local attractions. Winged Villa is the perfect place for anyone seeking a trelaxed and scenic escape in the hills of Bhimtal.'
};

export default function Facilities({ hotel }: Props) {
  // hotel.premiumFacilities = hotel.premiumFacilities.slice(0, 1);
  return (
    <>
      <div className="relative mx-auto flex w-full max-w-7xl translate-y-0 flex-col items-center justify-between bg-cover px-4">
        <div className="relative flex h-full w-full max-w-7xl flex-col items-center justify-between gap-12">
          <div className="flex w-full flex-col items-center justify-between gap-12 md:self-start">
            <h2 className="text-4xl font-medium md:text-7xl">
              About <span className="text-primary">Us</span>
            </h2>
            <p className="max-w-5xl justify-end text-center font-light text-default-500">
              {AboutUsMap[hotel.slug]}
            </p>
          </div>
        </div>
        <div
          className={cn(
            `mt-8 grid w-full grid-cols-1 justify-center gap-4 sm:grid-cols-2 md:grid-cols-3`,
            hotel.premiumFacilities.length === 1
              ? 'max-w-xl sm:grid-cols-1 md:grid-cols-1'
              : hotel.premiumFacilities.length === 2
                ? 'sm:grid-cols-2 md:grid-cols-2'
                : hotel.premiumFacilities.length === 3
                  ? 'sm:grid-cols-3 md:grid-cols-3'
                  : hotel.premiumFacilities.length === 4
                    ? 'max-w-4xl sm:grid-cols-2 md:grid-cols-2'
                    : ''
          )}
        >
          {hotel.premiumFacilities.map((item) => (
            <div
              key={item.name}
              className="mx-auto flex max-w-[300px] flex-col"
            >
              <Image
                alt="hotel"
                src={item.src}
                className="aspect-video w-full rounded-3xl object-cover"
                width={300}
                height={180}
              />
              <div className="mt-4">
                <h3 className="text-xl font-semibold capitalize">
                  {item.name}
                </h3>
                <p
                  title={item.description}
                  className="line-clamp-3 font-light text-default-500"
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* other facilities */}
        <div className="relative mt-24 flex h-full w-full max-w-7xl flex-col items-start justify-between gap-12">
          <div className="flex w-full flex-col items-center justify-between gap-4">
            <h2 className="text-4xl font-medium md:text-7xl">
              Other <span className="text-primary">Existing</span> Facilities
            </h2>
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-3">
              {hotel.otherFacilities.map((item) => (
                <div
                  key={item.name}
                  className="flex max-w-[200px] flex-col transition-all hover:scale-105"
                >
                  <Image
                    alt="hotel"
                    src={item.src}
                    className="aspect-square rounded-full object-cover"
                    width={200}
                    height={200}
                  />
                  <p className="mt-2 text-center font-light capitalize leading-tight text-default-500">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
