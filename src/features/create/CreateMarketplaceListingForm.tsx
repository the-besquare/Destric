"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { DestricInput } from '@/components/ui-kit/DestricInput';
import { DestricButton } from '@/components/ui-kit/DestricButton';
import { DestricStepper } from '@/components/ui-kit/DestricStepper';
import { DestricImageUploader } from '@/components/ui-kit/DestricImageUploader';
import { generateUploadUrl } from '@/actions/storage.actions';

interface FormData {
  title: string;
  description: string;
  price: string;
  category: string;
}

export function CreateMarketplaceListingForm({ onSuccess }: { onSuccess: () => void }) {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, trigger } = useForm<FormData>();

  const nextStep = async (fieldsToValidate: (keyof FormData)[]) => {
    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep(s => s + 1);
  };

  const uploadImagesToR2 = async (files: File[]): Promise<string[]> => {
    const uploadedUrls: string[] = [];
    
    for (const file of files) {
      // 1. Request Presigned URL from Next.js Server Action
      let presigned;
      try {
        presigned = await generateUploadUrl(file.name, file.type);
      } catch (err) {
        console.warn('Server Action failed (likely static export).', err);
        // Fallback or handle static mobile export scenario here
        throw new Error('Upload server unavailable in this environment.');
      }

      if (!presigned || !presigned.success || !presigned.url) {
        throw new Error(presigned?.error || 'Failed to generate upload link.');
      }

      // 2. Upload directly to Cloudflare R2 from the client browser
      const uploadRes = await fetch(presigned.url, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
        },
      });

      if (!uploadRes.ok) {
        throw new Error('Failed to put object in R2.');
      }

      // 3. Store the public URL
      if (presigned.publicUrl) {
        uploadedUrls.push(presigned.publicUrl);
      }
    }

    return uploadedUrls;
  };

  const onSubmit = async (data: FormData) => {
    setGlobalError(null);
    setIsSubmitting(true);

    try {
      let imageUrls: string[] = [];
      if (images.length > 0) {
        imageUrls = await uploadImagesToR2(images);
      }

      // Here you would call your marketplace.service.ts to save the document to Firebase
      console.log('Final Listing Data:', { ...data, images: imageUrls });
      
      // Simulate save delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      onSuccess();
    } catch (error: any) {
      setGlobalError(error.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-24 h-full">
      <div className="flex flex-col gap-8">
        <h2 className="text-20 font-black tracking-tight text-white">New Listing</h2>
        <DestricStepper currentStep={step} totalSteps={3} />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col gap-24 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              className="flex flex-col gap-16 flex-1"
            >
              <DestricInput
                label="Listing Title"
                placeholder="What are you selling?"
                {...register('title', { required: 'Title is required', maxLength: 80 })}
                error={errors.title?.message as string}
              />
              <DestricInput
                label="Description"
                placeholder="Describe the condition, details..."
                {...register('description', { required: 'Description is required' })}
                error={errors.description?.message as string}
                // ideally this would be a textarea but we reuse DestricInput for now
              />
              <div className="mt-auto pt-16">
                <DestricButton type="button" onClick={() => nextStep(['title', 'description'])}>
                  Next Step
                </DestricButton>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              className="flex flex-col gap-16 flex-1"
            >
              <DestricInput
                label="Price"
                type="number"
                placeholder="0.00"
                {...register('price', { required: 'Price is required' })}
                error={errors.price?.message as string}
              />
              <DestricInput
                label="Category"
                placeholder="e.g. electronics, services..."
                {...register('category', { required: 'Category is required' })}
                error={errors.category?.message as string}
              />
              <div className="mt-auto pt-16 flex gap-12">
                <DestricButton type="button" variant="outline" onClick={() => setStep(1)}>
                  Back
                </DestricButton>
                <div className="flex-1">
                  <DestricButton type="button" onClick={() => nextStep(['price', 'category'])}>
                    Next Step
                  </DestricButton>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              className="flex flex-col gap-16 flex-1"
            >
              <h3 className="text-12 font-bold text-zinc-500 uppercase tracking-widest">Photos</h3>
              <DestricImageUploader onImagesSelected={setImages} maxFiles={4} maxSizeMB={5} />
              
              {globalError && (
                <div className="bg-red-500/10 border border-red-500/20 p-12 rounded-12 text-12 font-medium text-red-400">
                  {globalError}
                </div>
              )}

              <div className="mt-auto pt-16 flex gap-12">
                <DestricButton type="button" variant="outline" onClick={() => setStep(2)}>
                  Back
                </DestricButton>
                <div className="flex-1">
                  <DestricButton type="submit" isLoading={isSubmitting}>
                    Publish Listing
                  </DestricButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
