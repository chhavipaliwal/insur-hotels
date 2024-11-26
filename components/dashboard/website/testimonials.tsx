import { Website } from '@/lib/interface';
import { useFormik } from 'formik';
import {
  Button,
  Image,
  Input,
  Link,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Progress,
  Tooltip
} from '@nextui-org/react';
import { Icon } from '@iconify/react/dist/iconify.js';
import { IconPencil, IconTrash, IconPlus, IconX } from '@tabler/icons-react';
import { toast } from 'sonner';
import React from 'react';
import { useRouter } from 'next/navigation';

interface Props {
  website: Website;
}

export default function Testimonials({ website }: Props) {
  const [stepCount, setStepCount] = React.useState(0);
  const [progressMessage, setProgressMessage] = React.useState('');
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      testimonials: website.testimonials
    },
    onSubmit: async (values) => {
      try {
        await fetch(`/api/website`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values)
        });
        toast.success('Website updated successfully');
      } catch (error) {
        console.error(error);
        toast.error('Something went wrong');
      }
    }
  });

  const handleAddTestimonial = () => {
    formik.setFieldValue('testimonials', [
      ...formik.values.testimonials,
      { name: '', comment: '', url: '', favicon: '' }
    ]);
  };

  const handleDeleteTestimonial = async (index: number) => {
    const updatedTestimonials = formik.values.testimonials.filter(
      (_, i) => i !== index
    );
    formik.setFieldValue('testimonials', updatedTestimonials);
  };

  return (
    <>
      <div>
        <div className="px-4 sm:px-0">
          <h3 className="text-base font-semibold leading-7 text-gray-900">
            Testimonials
          </h3>
          <p className="max-w-2xl text-sm leading-6 text-gray-500">
            Update your website testimonials
          </p>
        </div>
        <form onSubmit={formik.handleSubmit} className="mt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {formik.values.testimonials.map((item, index) => (
              <div
                key={index}
                className="group relative flex max-w-xs flex-col rounded-2xl border p-2"
              >
                <Button
                  variant="flat"
                  color="danger"
                  size="sm"
                  className="absolute -right-2 -top-2 z-50 hidden group-hover:flex"
                  onClick={() => handleDeleteTestimonial(index)}
                  isIconOnly
                  radius="full"
                >
                  <IconX size={18} />
                </Button>

                <div className="mt-4 flex flex-col gap-2">
                  <Input
                    label="Title"
                    value={formik.values.testimonials[index].name}
                    name="name"
                    size="sm"
                    onChange={(e) => {
                      formik.setFieldValue(
                        `testimonials[${index}].name`,
                        e.target.value
                      );
                    }}
                  />
                  <Input
                    label="Description"
                    value={formik.values.testimonials[index].comment}
                    name="comment"
                    onChange={(e) => {
                      formik.setFieldValue(
                        `testimonials[${index}].comment`,
                        e.target.value
                      );
                    }}
                  />
                  <Input
                    label="URL"
                    value={formik.values.testimonials[index].url}
                    name="url"
                    onChange={(e) => {
                      formik.setFieldValue(
                        `testimonials[${index}].url`,
                        e.target.value
                      );
                    }}
                  />
                  <Input
                    label="Image URL (Optional)"
                    value={formik.values.testimonials[index].favicon}
                    name="favicon"
                    onChange={(e) => {
                      formik.setFieldValue(
                        `testimonials[${index}].favicon`,
                        e.target.value
                      );
                    }}
                    description={
                      <Tooltip
                        className="max-w-56"
                        content={
                          'Image URL is only required if the favicon is not available/blurred'
                        }
                      >
                        <Icon icon="tabler:info-circle-filled" />
                      </Tooltip>
                    }
                  />
                </div>
              </div>
            ))}
            {formik.values.testimonials.length < 15 && (
              <div className="relative flex h-full min-h-24 w-full max-w-xs flex-col rounded-2xl border border-dashed border-default-500">
                <div className="ga-2 absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 transform flex-col items-center justify-center">
                  <Button
                    variant="flat"
                    color="primary"
                    size="lg"
                    onClick={handleAddTestimonial}
                    isIconOnly
                    radius="full"
                  >
                    <IconPlus size={24} />
                  </Button>
                  <Link className="whitespace-nowrap text-center">Add New</Link>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end py-4">
            <Button
              type="submit"
              color="primary"
              endContent={<Icon icon="tabler:check" />}
              isLoading={formik.isSubmitting}
              onPress={() => {
                formik.handleSubmit();
              }}
            >
              Update
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
