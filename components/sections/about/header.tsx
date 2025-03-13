import Image from 'next/image';

export default function Header() {
  return (
    <>
      <div
        className="mt-12 flex flex-col py-12"
        style={{
          backgroundImage: `url('/hero-1.png')`
        }}
      >
        <div className="flex flex-col items-center">
          <h2 className="text-center text-4xl font-bold uppercase sm:text-6xl">
            About <span className="text-primary">US</span>
          </h2>
          <hr className="w-full max-w-sm border-2 border-black" />
          <p className="text-center text-xl uppercase sm:text-2xl">
            THE STORY OF INSUR HOTELS
          </p>
        </div>
        <div className="mt-8 flex flex-col items-center justify-center sm:flex-row">
          <div className="w-[calc(100%_-_20px)] max-w-2xl translate-y-16 rounded-3xl border border-black bg-[#BEB185] p-4 text-[#32453A] shadow-xl sm:aspect-video sm:h-[350px] sm:w-[inherit] sm:translate-x-16 sm:translate-y-0 sm:text-xl">
            <p>
              In the <strong>year 2015</strong>, a vision was born.{' '}
              <strong>Shri S.K. Chawla</strong>, a man deeply passionate about
              nature, wildlife, and hospitality, envisioned a chain of resorts
              that could bring people closer to the beauty of India&apos;s
              wilderness. This vision gave life to Insur Hotels, a family-run
              venture rooted in the values of exceptional hospitality,
              sustainable practices, and creating unforgettable experiences.
            </p>
            <br />
            <p>
              But the story of Insur Hotels is more than just a timeline of
              milestones—it&apos;s a tale of passion, legacy, and an unwavering
              commitment to both nature and people.
            </p>
          </div>
          <div>
            <Image
              src={'/about/about-header.png'}
              alt="About Header"
              width={400}
              height={400}
              className="aspect-square rounded-3xl object-cover object-center"
            />
          </div>
        </div>
      </div>
    </>
  );
}
