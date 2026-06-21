/**
 * --------------------------------------------------------------------------
 * File Name: contact-form.tsx
 * Description: Client-side contact form for the Yakspirit Adventures contact page.
 *              Handles name, email, phone, subject, and message fields with
 *              validation and toast feedback.
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

'use client';

import { useState, useCallback, type FormEvent, type ChangeEvent } from 'react';
import { z } from 'zod/v4';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/providers/toast-provider';
import { Send, User, Mail, Phone, Globe, Building, FileText } from 'lucide-react';

/** Contact form field values */
interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  subject: string;
  message: string;
}

/** Contact form validation errors keyed by field */
interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  city?: string;
  subject?: string;
  message?: string;
}

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(7, 'Please enter a valid phone number')
    .regex(/^\+?[\d\s\-()]+$/, 'Please enter a valid phone number'),
  country: z.string().min(2, 'Country must be at least 2 characters'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  subject: z.string().min(2, 'Subject must be at least 2 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

/**
 * Client component that renders and handles the contact form submission.
 *
 * Validates inputs using Zod, shows toast notifications, and resets the form
 * on successful submission.
 *
 * @returns The contact form element
 */
export function ContactForm() {
  const { toast } = useToast();
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback(
    (field: keyof ContactFormValues) =>
      (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValues((prev) => ({ ...prev, [field]: e.target.value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      },
    []
  );

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const result = contactSchema.safeParse(values);
      if (!result.success) {
        const fieldErrors: ContactFormErrors = {};
        result.error.issues.forEach((issue) => {
          const path = issue.path[0] as keyof ContactFormErrors;
          fieldErrors[path] = issue.message;
        });
        setErrors(fieldErrors);
        toast({
          title: 'Please check your inputs',
          variant: 'error',
        });
        return;
      }

      setIsSubmitting(true);

      try {
        // Stub: replace with actual API call when backend endpoint is ready
        await new Promise((resolve) => setTimeout(resolve, 1200));
        toast({
          title: 'Message sent',
          description: 'Thank you for contacting us. We will get back to you soon.',
          variant: 'success',
        });
        setValues({
          name: '',
          email: '',
          phone: '',
          country: '',
          city: '',
          subject: '',
          message: '',
        });
        setErrors({});
      } catch {
        toast({
          title: 'Failed to send message',
          description: 'Something went wrong. Please try again later.',
          variant: 'error',
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, toast]
  );

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-navy-900 to-navy-800 px-6 py-8 sm:px-10">
        <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
          Send us a Message
        </h3>
        <p className="mt-2 text-gray-300">
          Fill out the form below and we will respond as soon as possible.
        </p>
      </div>

      {/* Form */}
      <div className="p-6 sm:p-10">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid gap-6 sm:grid-cols-2">
            <Input
              id="contact-name"
              label="Full Name"
              placeholder="      John Doe"
              value={values.name}
              onChange={handleChange('name')}
              error={errors.name}
              leftIcon={<User className="h-4 w-4" />}
              required
              autoComplete="name"
              className="h-12 pl-12 pr-5"
            />
            <Input
              id="contact-email"
              type="email"
              label="Email Address"
              placeholder="      john@example.com"
              value={values.email}
              onChange={handleChange('email')}
              error={errors.email}
              leftIcon={<Mail className="h-4 w-4" />}
              required
              autoComplete="email"
              className="h-12 pl-12 pr-5"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Input
              id="contact-phone"
              type="tel"
              label="Phone Number"
              placeholder="      +977-98XXXXXXXX"
              value={values.phone}
              onChange={handleChange('phone')}
              error={errors.phone}
              leftIcon={<Phone className="h-4 w-4" />}
              required
              autoComplete="tel"
              className="h-12 pl-12 pr-5"
            />
            <Input
              id="contact-country"
              label="Country"
              placeholder="      Your country"
              value={values.country}
              onChange={handleChange('country')}
              error={errors.country}
              leftIcon={<Globe className="h-4 w-4" />}
              required
              className="h-12 pl-12 pr-5"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Input
              id="contact-city"
              label="City"
              placeholder="      Your city"
              value={values.city}
              onChange={handleChange('city')}
              error={errors.city}
              leftIcon={<Building className="h-4 w-4" />}
              required
              className="h-12 pl-12 pr-5"
            />
            <Input
              id="contact-subject"
              label="Subject"
              placeholder="      Enter subject"
              value={values.subject}
              onChange={handleChange('subject')}
              error={errors.subject}
              leftIcon={<FileText className="h-4 w-4" />}
              required
              className="h-12 pl-12 pr-5"
            />
          </div>

          <Textarea
            id="contact-message"
            label="Message"
            placeholder="Tell us about your travel plans or question..."
            value={values.message}
            onChange={handleChange('message')}
            error={errors.message}
            required
            rows={5}
            showCharCount
            maxLength={1000}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            rightIcon={<Send className="h-4 w-4" />}
            className="w-full bg-[#FD4620] text-white hover:bg-[#ca3719] sm:w-auto"
          >
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
}
