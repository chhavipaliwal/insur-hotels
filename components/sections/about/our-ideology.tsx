import Image from 'next/image';

export default function OurIdeology() {
  return (
    <>
      <div
        className="mt-12 flex flex-col px-4 py-12"
        style={{
          backgroundImage: `url('/hero-1.png')`
        }}
      >
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-center text-4xl font-bold sm:text-6xl">
            Our <span className="text-primary">Ideology</span>
          </h2>
          <hr className="w-full max-w-sm border-2 border-black" />
          <p className="text-center text-xl uppercase sm:text-2xl">
            A Promise to Nature and Guests
          </p>
        </div>
        <div>
          <video
            src={'/about/about-ideology.mp4'}
            className="mx-auto mt-8 aspect-[3/1] w-full max-w-6xl rounded-xl rounded-tr-[30%] border-2 border-primary object-cover object-center"
            height={400}
            width={800}
            autoPlay
            loop
            muted
            controls={false}
            playsInline
            preload="auto"
          />
        </div>
      </div>
    </>
  );
}
