'use client';

import Image from 'next/image';

export default function CoreValues() {
  return (
    <>
      <div className="flex flex-col items-center pt-12">
        <h2 className="text-4xl font-bold sm:text-6xl">
          Core values and <span className="text-primary">beliefs</span>
        </h2>
        <div className="mt-24 flex aspect-square w-full max-w-3xl justify-center">
          <Image
            src={'/about/about-values.png'}
            alt=""
            height={800}
            width={800}
          />
        </div>
      </div>
    </>
  );
}
