'use client';
import React from 'react';
import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger
} from '@heroui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Hotel } from '@/lib/interface';
import { Icon } from '@iconify/react/dist/iconify.js';
import Image from 'next/image';

interface Props {
  hotels: Hotel[];
  session: any;
}

export default function Navbar({ hotels, session }: Props) {
  const pathname = usePathname();
  if (pathname.includes('/auth') || pathname.includes('/dashboard'))
    return null;

  const locations = [
    {
      label: 'Ranthambore',
      route: 'seraibagh'
    },
    {
      label: 'Jim Corbett',
      route: 'riverwalk'
    },
    {
      label: 'Bhimtal',
      route: 'winged-villa'
    }
  ];

  return (
    <div className="mx-auto flex max-w-7xl items-center justify-between bg-background p-4">
      <div className="flex items-center gap-4 lg:gap-12">
        <Link href={'/'}>
          <Image
            width={100}
            height={50}
            src="/logo.png"
            alt="insur-hotel"
            className="w-[100px]"
          />
        </Link>
        <ul className="hidden items-center gap-8 lg:flex">
          {/* <li>
            <Dropdown className="cursor-pointer backdrop-blur-sm">
              <DropdownTrigger>
                <span className="flex cursor-pointer items-center">
                  Locations <IconChevronDown size={20} className="ml-1" />
                </span>
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Hotels Selection"
                className="bg-transparent"
              >
                {hotels?.map((hotel) => (
                  <DropdownItem key={hotel.slug} as={Link} href={hotel.slug}>
                    {hotel.name}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          </li> */}
          <li>
            <Link href={'/about'} className="whitespace-nowrap">
              About Us
            </Link>
          </li>
          <li>
            <Link href={'/contact'}>Contact</Link>
          </li>
          {locations.map((location) => (
            <li key={location.route}>
              <Link href={`/${location.route}`} className="whitespace-nowrap">
                {location.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-2">
        {session ? (
          <>
            <Button
              radius="full"
              as={Link}
              href="/contact"
              color="primary"
              variant="flat"
            >
              Book Now
            </Button>
            <Dropdown>
              <DropdownTrigger>
                <Avatar
                  name={session.user?.name || ''}
                  as={Button}
                  isIconOnly
                  src={session.user?.image || ''}
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="User Menu">
                <DropdownItem
                  key="dashboard"
                  as={Link}
                  href="/dashboard/hotels"
                >
                  Dashboard
                </DropdownItem>
                <DropdownItem
                  key="logout"
                  className="text-danger"
                  color="danger"
                  onPress={() => signOut()}
                >
                  Logout
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </>
        ) : (
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="tel:9509194091"
              className="flex items-center gap-1 hover:underline"
            >
              <Icon icon="solar:phone-linear" width={20} />
              9509194091
            </Link>
            <Link
              href="mailto:reservations@seraibagh.com"
              className="flex items-center gap-1 hover:underline"
            >
              <Icon icon="solar:mailbox-linear" width={20} />
              reservations@seraibagh.com
            </Link>
            {/* <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Button
                  radius="full"
                  variant="bordered"
                  className="hidden sm:flex"
                >
                  Contact Us
                </Button>
              </DropdownTrigger>
              <DropdownMenu>
                <DropdownItem
                  // href="mailto:reservations@seraibagh.com"
                  // target="BLANK"
                  key="email"
                  className="items-start"
                  startContent={<Icon icon="solar:mailbox-linear" width={20} />}
                  onPress={() => {
                    navigator.clipboard.writeText('reservations@seraibagh.com');
                    addToast({
                      title: 'Email copied to clipboard',
                      color: 'success',
                      endContent: (
                        <Button
                          color="success"
                          size="sm"
                          onPress={() => {
                            window.open(
                              'mailto:reservations@seraibagh.com',
                              '_blank'
                            );
                          }}
                          variant="flat"
                          aria-label="Copy to clipboard"
                        >
                          Send Email
                        </Button>
                      )
                    });
                  }}
                >
                  reservations@seraibagh.com
                </DropdownItem>
                <DropdownItem
                  href="tel:919509194091"
                  target="BLANK"
                  key="phone"
                  className="items-start"
                  startContent={<Icon icon="solar:phone-linear" width={20} />}
                  onPress={() => {
                    navigator.clipboard.writeText('+91 9509194091');
                    addToast({
                      title: 'Phone number copied to clipboard',
                      color: 'success',
                      endContent: (
                        <Button
                          color="success"
                          size="sm"
                          onPress={() => {
                            window.open('tel:919509194091', '_blank');
                          }}
                          variant="flat"
                        >
                          Call Now
                        </Button>
                      )
                    });
                  }}
                >
                  +91 9509194091
                </DropdownItem>
              </DropdownMenu>
            </Dropdown> */}
          </div>
        )}
        <div className="lg:hidden">
          <Dropdown aria-label="More of Us">
            <DropdownTrigger>
              <Button isIconOnly variant="light">
                <Icon
                  icon="solar:hamburger-menu-line-duotone"
                  fontSize={24}
                  stroke="2"
                />
              </Button>
            </DropdownTrigger>
            <DropdownMenu>
              <DropdownSection title="Contact Us" showDivider>
                <DropdownItem
                  key="phone"
                  onPress={() => {
                    window.open('tel:9509194091');
                  }}
                >
                  +91 9509194091
                </DropdownItem>
                <DropdownItem
                  key="email"
                  onPress={() => {
                    window.open('mailto:reservations@seraibagh.com');
                  }}
                >
                  reservations@seraibagh.com
                </DropdownItem>
              </DropdownSection>
              <DropdownSection title="More of Us" showDivider>
                <DropdownItem key="about" href="/about">
                  About Us
                </DropdownItem>
                <DropdownItem key="contact" href="/contact">
                  Contact
                </DropdownItem>
              </DropdownSection>
              <DropdownSection title="Locations" showDivider>
                <DropdownItem key="seraibagh" href="/seraibagh">
                  Ranthambore
                </DropdownItem>
                <DropdownItem key="riverwalk" href="/riverwalk">
                  Jim Corbett
                </DropdownItem>
                <DropdownItem key="winged-villa" href="/winged-villa">
                  Bhimtal
                </DropdownItem>
              </DropdownSection>
              <DropdownSection title="Authenticate">
                <DropdownItem
                  hidden
                  className={session ? 'hidden' : ''}
                  as={Link}
                  key="login"
                  href="/auth/login"
                >
                  Login
                </DropdownItem>
                <DropdownItem
                  key="logout"
                  className={!session ? 'hidden' : ''}
                  color="danger"
                  onPress={() => signOut()}
                >
                  Logout
                </DropdownItem>
              </DropdownSection>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>
    </div>
  );
}
