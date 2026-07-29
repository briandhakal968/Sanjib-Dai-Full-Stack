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
import { apiClient } from '@/services/api/api-client';
import { Endpoints } from '@/constants/api-endpoints';
import { CheckCircle2, Send } from 'lucide-react';
import { errorHandler } from '@/services/error-handler';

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
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .regex(/^(?![\d\s]+$)[\p{L}\s\-'.]+$/u, 'Name cannot contain numbers or special characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(7, 'Phone must be at least 7 digits')
    .regex(/^\+?[\d\s\-()]+$/, 'Phone can only contain digits, +, -, spaces, and parentheses'),
  country: z
    .string()
    .min(2, 'Country must be at least 2 characters')
    .regex(/^(?![\d\s]+$)[\p{L}\s\-'.]+$/u, 'Country cannot contain numbers'),
  city: z
    .string()
    .min(2, 'City must be at least 2 characters')
    .regex(/^(?![\d\s]+$)[\p{L}\s\-'.]+$/u, 'City cannot contain numbers'),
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
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = useCallback(
    (field: keyof ContactFormValues) =>
      (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const newValue = e.target.value;
        const updatedValues = { ...values, [field]: newValue };
        setValues(updatedValues);

        const result = contactSchema.safeParse(updatedValues);
        if (!result.success) {
          const fieldIssue = result.error.issues.find((i) => i.path[0] === field);
          setErrors((prev) => ({ ...prev, [field]: fieldIssue?.message }));
        } else {
          setErrors((prev) => {
            const next = { ...prev };
            delete next[field];
            return next;
          });
        }

        if (successMessage) setSuccessMessage(null);
      },
    [values, successMessage]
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
        await apiClient.post(Endpoints.CONTACT, result.data);
        setSuccessMessage('Thank you for contacting us. We will get back to you soon.');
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
      } catch (err: unknown) {
        toast({
          title: 'Failed to send message',
          description: errorHandler.getErrorMessage(err),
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
      <div className="bg-secondary px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
        <h3 className="text-xl font-extrabold text-white sm:text-2xl lg:text-3xl">
          Send us a Message
        </h3>
        <p className="font-medium mt-1 sm:mt-2 text-sm sm:text-base text-white/80">
          Fill out the form below and we will respond as soon as possible.
        </p>
      </div>

      {/* Form */}
      <div className="p-4 sm:p-6 lg:p-10">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid gap-6 sm:grid-cols-2">
            <Input
              id="contact-name"
              label="Full Name"
              placeholder="Enter your name"
              value={values.name}
              onChange={handleChange('name')}
              error={errors.name}
              required
              autoComplete="name"
              className="h-12 px-5"
            />
            <Input
              id="contact-email"
              type="email"
              label="Email Address"
              placeholder="Enter your email"
              value={values.email}
              onChange={handleChange('email')}
              error={errors.email}
              required
              autoComplete="email"
              className="h-12 px-5"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Input
              id="contact-phone"
              type="tel"
              label="Phone Number"
              placeholder="Enter your phone"
              value={values.phone}
              onChange={handleChange('phone')}
              error={errors.phone}
              required
              autoComplete="tel"
              className="h-12 px-5"
            />
            <Input
              id="contact-country"
              label="Country"
              placeholder="Enter your country"
              value={values.country}
              onChange={handleChange('country')}
              error={errors.country}
              required
              className="h-12 px-5"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Input
              id="contact-city"
              label="City"
              placeholder="Enter your city"
              value={values.city}
              onChange={handleChange('city')}
              error={errors.city}
              required
              className="h-12 px-5"
            />
            <Input
              id="contact-subject"
              label="Subject"
              placeholder="Enter subject"
              value={values.subject}
              onChange={handleChange('subject')}
              error={errors.subject}
              required
              className="h-12 px-5"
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

          {successMessage && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
              <span className="font-medium">{successMessage}</span>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            rightIcon={<Send className="h-4 w-4" />}
            className="w-full bg-yellow text-white hover:bg-yellow/90 sm:w-auto"
          >
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
}
