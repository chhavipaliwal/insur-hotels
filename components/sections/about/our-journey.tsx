'use client';
import { cn } from '@/lib/utils';
import { Icon } from '@iconify/react/dist/iconify.js';
import {
  Button,
  Card,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure
} from '@nextui-org/react';
import { useState } from 'react';

export default function OurJourney() {
  const ViewModal = useDisclosure();
  const [step, setStep] = useState<number>(0);

  return (
    <>
      <div className="mx-auto mt-24 flex max-w-7xl flex-col px-4">
        <div className="flex flex-col items-start justify-center">
          <h2 className="text-center text-4xl font-bold sm:text-6xl">
            Our <span className="text-primary">Journey</span>
          </h2>
          <hr className="w-full max-w-96 border-2 border-black" />
          <p className="text-center text-xl uppercase sm:text-2xl">
            From Dream to Reality
          </p>
        </div>
        <div
          className="relative mx-auto mb-24 mt-16 flex aspect-video w-screen bg-no-repeat"
          style={{
            backgroundImage: 'url(/about/roadmap-road.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="relative h-full w-1/2">
            <FeatureTooltip
              onClick={() => {
                setStep(2);
                ViewModal.onOpenChange();
              }}
              description={
                <>
                  The story began with <strong>Winged Villa</strong>, nestled in
                  the serene hills of Bhimtal and Sattal, which opened its doors
                  in 2018. This marked the start of our journey to offer luxury
                  resorts in India that blend comfort with the wilderness.
                </>
              }
              className="right-[10%] top-[10%] sm:right-[15%] md:right-[5%]"
              classNames={{
                pinger: 'right-[-20%] hidden'
              }}
            />
            <FeatureTooltip
              onClick={() => {
                setStep(4);
                ViewModal.onOpenChange();
              }}
              description={
                <>
                  <strong>In 2023</strong>, the journey reached Rajasthan with
                  <strong>Seraibagh</strong>, a luxurious escape in the heart of
                  Ranthambore, where wildlife enthusiasts can immerse themselves
                  in thrilling safaris and serene landscapes.
                </>
              }
              className="right-[-50%] top-[70%] sm:right-[-40%] md:right-[-60%] md:top-[80%]"
              classNames={{
                pinger: 'right-[-20%] hidden'
              }}
            />
          </div>
          <div className="relative h-full w-1/2">
            <FeatureTooltip
              onClick={() => {
                setStep(1);
                ViewModal.onOpenChange();
              }}
              description={
                <>
                  Our roots as a family go back to <strong>1979</strong>, when
                  we began our ventures in the import of non-ferrous metals,
                  followed by <strong>real estate development in 2004</strong>.
                  These decades of experience, combined with a deep love for
                  nature and travel, have shaped the essence of Insur Hotels.
                </>
              }
              className="left-[0%] top-[-10%] sm:left-[10%] md:left-[20%]"
              classNames={{
                pinger: 'hidden'
              }}
            />
            <FeatureTooltip
              onClick={() => {
                setStep(3);
                ViewModal.onOpenChange();
              }}
              description={
                <>
                  Next came <strong>Riverwalk</strong>, launched in{' '}
                  <strong>2019</strong>, a tranquil retreat in the heart of
                  <strong>Marchula, Jim Corbett</strong>, bringing guests closer
                  to the enchanting beauty of Corbett National Park.
                </>
              }
              className="left-[-10%] top-[30%] sm:left-[0%] md:left-[10%]"
              classNames={{
                pinger: 'hidden'
              }}
            />
          </div>
        </div>
      </div>
      <Modal
        backdrop="blur"
        isOpen={ViewModal.isOpen}
        onOpenChange={ViewModal.onOpenChange}
        size="4xl"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold">Our Journey</h2>
                <p className="text-sm font-normal text-gray-500">
                  From Dream to Reality
                </p>
              </ModalHeader>
              <ModalBody>
                <p>
                  {/* map content with key */}
                  {RoadMap[step]}
                </p>
              </ModalBody>
              <ModalFooter className="w-full items-center">
                <Button
                  fullWidth
                  color={step === 1 ? 'default' : 'primary'}
                  variant={step === 1 ? 'flat' : 'solid'}
                  onClick={() => {
                    setStep(step - 1);
                  }}
                  isDisabled={step === 1}
                  isIconOnly
                  startContent={<Icon icon="akar-icons:arrow-left" />}
                ></Button>
                <span className="text-default-500">{step} of 4</span>
                <Button
                  fullWidth
                  color={step === 4 ? 'default' : 'primary'}
                  variant={step === 4 ? 'flat' : 'solid'}
                  onClick={() => {
                    setStep(step + 1);
                    if (step === 4) {
                      onClose();
                    }
                  }}
                  isIconOnly
                  startContent={<Icon icon="akar-icons:arrow-right" />}
                ></Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

export interface FeatureTooltipProps {
  onClick?: () => void;
  className?: string;
  description?: React.ReactNode;
  classNames?: {
    container?: string;
    title?: string;
    description?: string;
    pinger?: string;
  };
}

function FeatureTooltip({
  onClick,
  className,
  description = 'Description',
  classNames
}: FeatureTooltipProps) {
  return (
    <>
      <div className={cn('absolute w-fit', className)}>
        <Card
          className={cn(
            'w-[80%] scale-50 rounded-[12px] border-2 border-dotted border-default-500 bg-background p-3 text-lg sm:scale-75 md:w-[60%] md:scale-100',
            classNames?.container
          )}
          isPressable
          isHoverable
          onClick={onClick}
        >
          <p
            className={cn(
              'line-clamp-4 text-start text-sm text-[#191919]',
              classNames?.description
            )}
          >
            {description}
          </p>
        </Card>
        <div
          className={cn(
            'absolute right-[-12%] flex aspect-square size-6 items-center justify-center rounded-full bg-white text-black shadow',
            classNames?.pinger
          )}
        >
          <div className="absolute aspect-square size-6 animate-ping rounded-full bg-white"></div>
          <Icon icon="akar-icons:plus" />
        </div>
      </div>
    </>
  );
}

const RoadMap: Record<number, React.ReactNode> = {
  1: (
    <>
      Our roots as a family go back to <strong>1979</strong>, when we began our
      ventures in the import of non-ferrous metals, followed by{' '}
      <strong>real estate development in 2004</strong>. These decades of
      experience, combined with a deep love for nature and travel, have shaped
      the essence of Insur Hotels.
    </>
  ),
  2: (
    <>
      The story began with <strong>Winged Villa</strong>, nestled in the serene
      hills of Bhimtal and Sattal, which opened its doors in 2018. This marked
      the start of our journey to offer luxury resorts in India that blend
      comfort with the wilderness.
    </>
  ),
  3: (
    <>
      Next came <strong>Riverwalk</strong>, launched in <strong>2019</strong>, a
      tranquil retreat in the heart of <strong>Marchula, Jim Corbett</strong>,
      bringing guests closer to the enchanting beauty of Corbett National Park.
    </>
  ),
  4: (
    <>
      <strong>In 2023</strong>, the journey reached Rajasthan with{' '}
      <strong>Seraibagh</strong>, a luxurious escape in the heart of
      Ranthambore, where wildlife enthusiasts can immerse themselves in
      thrilling safaris and serene landscapes.
    </>
  )
};
