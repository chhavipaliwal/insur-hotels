import Image from 'next/image';

export default function WhatSetsUsApart() {
  return (
    <>
      <div className="mx-auto mt-24 flex max-w-[96rem] flex-col">
        <div className="flex flex-col items-center">
          <h2 className="text-4xl font-bold capitalize sm:text-6xl">
            What <span className="text-primary">Sets Insur Apart</span>
          </h2>
        </div>
        <div className="no-scrollbar mt-12 flex overflow-x-scroll">
          {items.map((item) => (
            <div
              key={item._id}
              className="group relative min-w-64 overflow-hidden"
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={400}
                height={800}
                className="inset-0 h-full w-full rounded-none object-cover object-center"
              />
              <div className="absolute inset-0 h-full w-full bg-black bg-opacity-0 transition-all group-hover:bg-opacity-50" />
              <div className="absolute left-0 top-0 z-10 flex h-full w-full flex-col gap-8 p-4 opacity-0 group-hover:opacity-100 sm:p-8">
                <h3 className="text-center text-lg font-bold text-secondary sm:text-2xl">
                  {item.title}
                </h3>
                <p className="text-center text-base text-white sm:text-lg">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const items = [
  {
    _id: '1',
    title: 'UNIQUE ARCHITECTURE & DESIGN',
    description:
      "Our resorts are designed to reflect the culture, crafts, and natural surroundings of their locations. Whether it's the traditional influences of Ranthambore, the serene charm of Bhimtal, or the wilderness of Corbett, each property tells its own story",
    image: '/about/about-grid-1.png',
    alt: 'Unique Architecture & Design'
  },
  {
    _id: '2',
    title: 'CULINARY EXCELLENCE FARM-TO-TABLE DINING',
    description:
      'Food is the heart of hospitality, and at Insur Hotels, we pride ourselves on using locally sourced ingredients to create fresh, hygienic, and delicious meals. Our farm-to-table concept ensures that every dish is not only flavorful but also sustainable.',
    image: '/about/about-grid-2.png',
    alt: 'CULINARY EXCELLENCE FARM-TO-TABLE DINING'
  },
  {
    _id: '3',
    title: 'STRONG COMMUNITY CONNECTIONS',
    description:
      'We believe in uplifting the communities around us. Nearly 99% of our staff come from local villages, and our operations contribute to the economic and social development of these areas.',
    image: '/about/about-grid-3.png',
    alt: 'STRONG COMMUNITY CONNECTIONS '
  },
  {
    _id: '4',
    title: 'COMMITMENT TO GREEN COVER',
    description:
      'Our properties are surrounded by indigenous trees and plants, specifically chosen to attract wildlife, birds, butterflies, and bees. This creates a tranquil, natural environment for our guests while supporting the local ecosystem.',
    image: '/about/about-grid-4.png',
    alt: 'COMMITMENT TO GREEN COVER'
  }
];
