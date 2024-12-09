import React from 'react';
import { Hotel, Room, Website } from '@/lib/interface';
import { isCaching } from '@/lib/config';
import Banner from '@/components/sections/hotel/banner';
import Footer from '@/components/sections/homepage/hero/footer';
import Main from '@/components/sections/hotel/main';
import {
  getHotels,
  getRooms,
  getRoomsWithHotelId,
  getWeather,
  getWebsite
} from '@/functions/get';
import { Weather } from '@/lib/weather';
import { Metadata } from 'next';
import axios from 'axios';

interface PageProps {
  params: {
    hotel: string;
  };
}

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const res = await axios.get(
    `${process.env.NEXTAUTH_URL}/api/hotels/name/${params.hotel}`
  );

  if (res.status === 200) {
    const hotel: Hotel = res.data;

    return {
      title: hotel?.pageTitle,
      description: hotel?.metaDescription,
      keywords: hotel?.keywords,
      openGraph: {
        title: hotel?.pageTitle,
        description: hotel?.metaDescription,
        images: hotel?.og
      },
      twitter: {
        card: 'summary_large_image',
        images: hotel?.og
      }
    };
  } else {
    return {
      title: 'Hotel Not Found',
      description: 'The requested hotel could not be found.'
    };
  }
}

export default async function Page({ params }: PageProps) {
  const hotels: Hotel[] = (await getHotels()) || ([] as Hotel[]);
  const website: Website = (await getWebsite()) || ({} as Website);
  const rooms: Room[] =
    (await getRoomsWithHotelId(params.hotel)) || ([] as Room[]);

  const res = await axios.get(
    `${process.env.NEXTAUTH_URL}/api/hotels/name/${params.hotel}`
  );
  const hotel: Hotel = res.data;

  return (
    <>
      <Banner hotel={hotel as Hotel} weather={{} as Weather} />
      <div className="mx-auto flex flex-col">
        <Main hotel={hotel} weather={{} as Weather} rooms={rooms} />
      </div>
      <Footer website={website} hotels={hotels} />
    </>
  );
}
