import Image from 'next/image';

export default function OurJourney() {
  return (
    <>
      <div className="mt-24 flex flex-col">
        <div className="flex flex-col items-start justify-center">
          <h2 className="text-center text-4xl font-bold sm:text-6xl">
            Our <span className="text-primary">Journey</span>
          </h2>
          <hr className="w-full max-w-96 border-2 border-black" />
          <p className="text-center text-xl uppercase sm:text-2xl">
            From Dream to Reality
          </p>
        </div>
        <div>
          <Image
            src="/about/roadmap.png"
            alt="Roadmap"
            width={2000}
            height={1200}
            className="select-none object-cover sm:-translate-y-12"
          />
        </div>
      </div>
    </>
  );
}
