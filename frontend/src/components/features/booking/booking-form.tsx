/**
 * Multi-step custom booking form for Yakspirit Adventures platform
 * @module Components/Features/Booking/BookingForm
 * @description A 5-step booking wizard with transportation type selection, pickup/destination,
 * date/time, group size/budget, and special requirements + contact info.
 * Includes step indicator, form validation per step, progress bar, and previous/next navigation.
 * 'use client'
 */

'use client';

import { useState, useCallback, useMemo, type FormEvent, type ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, type SelectOption } from '@/components/ui/select';
import {
  Circle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Send,
  Helicopter,
  MapPin,
  Calendar,
  Clock,
  Users,
  Wallet,
  Phone,
  Mail,
  User,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

/** Transportation type options */
export type TransportType = 'helicopter_tour' | 'seat_sharing';

/** Form data shape for the booking wizard */
export interface BookingFormValues {
  transportType: TransportType | '';
  pickupLocation: string;
  destination: string;
  date: string;
  time: string;
  groupSize: number;
  minBudget: number;
  maxBudget: number;
  specialRequirements: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

/** Per-step validation error map */
export interface StepErrors {
  [field: string]: string;
}

/** Component props */
export interface BookingFormProps {
  /** Initial form values */
  initialValues?: Partial<BookingFormValues>;
  /** Callback on successful form submission */
  onSubmit?: (values: BookingFormValues) => void | Promise<void>;
  /** Whether submission is in progress */
  isSubmitting?: boolean;
  /** Additional class names */
  className?: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const STEP_COUNT = 5;

const TRANSPORT_OPTIONS: { value: TransportType; label: string; description: string; icon: typeof Helicopter }[] = [
  { value: 'helicopter_tour', label: 'Trekking', description: 'Scenic aerial tours of Nepal', icon: Helicopter },
  { value: 'seat_sharing', label: 'Seat Sharing', description: 'Shared helicopter seats', icon: Helicopter },
];

const STEP_LABELS = [
  'Transport Type',
  'Pickup & Destination',
  'Date & Time',
  'Group & Budget',
  'Requirements & Contact',
];

const BUDGET_OPTIONS: SelectOption[] = [
  { value: '5000', label: 'Rs. 5,000' },
  { value: '10000', label: 'Rs. 10,000' },
  { value: '25000', label: 'Rs. 25,000' },
  { value: '50000', label: 'Rs. 50,000' },
  { value: '100000', label: 'Rs. 1,00,000' },
  { value: '250000', label: 'Rs. 2,50,000' },
  { value: '500000', label: 'Rs. 5,00,000' },
  { value: '1000000', label: 'Rs. 10,00,000' },
];

const GROUP_SIZE_OPTIONS: SelectOption[] = Array.from({ length: 20 }, (_, i) => ({
  value: String(i + 1),
  label: `${i + 1} ${i === 0 ? 'passenger' : 'passengers'}`,
}));

// ─── Validation ──────────────────────────────────────────────────────────────

function validateStep(step: number, values: BookingFormValues): StepErrors {
  const errors: StepErrors = {};

  switch (step) {
    case 0: {
      if (!values.transportType) {
        errors.transportType = 'Please select a transportation type';
      }
      break;
    }
    case 1: {
      if (!values.pickupLocation.trim()) {
        errors.pickupLocation = 'Pickup location is required';
      }
      if (!values.destination.trim()) {
        errors.destination = 'Destination is required';
      }
      if (
        values.pickupLocation.trim().toLowerCase() === values.destination.trim().toLowerCase() &&
        values.pickupLocation.trim().length > 0
      ) {
        errors.destination = 'Destination must differ from pickup location';
      }
      break;
    }
    case 2: {
      if (!values.date) {
        errors.date = 'Date is required';
      } else {
        const selected = new Date(values.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) {
          errors.date = 'Date cannot be in the past';
        }
      }
      if (!values.time) {
        errors.time = 'Time is required';
      }
      break;
    }
    case 3: {
      if (values.groupSize < 1) {
        errors.groupSize = 'At least 1 passenger required';
      }
      if (values.minBudget < 0) {
        errors.minBudget = 'Minimum budget must be 0 or more';
      }
      if (values.maxBudget <= 0) {
        errors.maxBudget = 'Maximum budget must be greater than 0';
      }
      if (values.minBudget > values.maxBudget) {
        errors.maxBudget = 'Maximum must exceed minimum budget';
      }
      break;
    }
    case 4: {
      if (!values.firstName.trim()) {
        errors.firstName = 'First name is required';
      }
      if (!values.lastName.trim()) {
        errors.lastName = 'Last name is required';
      }
      if (!values.email.trim()) {
        errors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = 'Please enter a valid email address';
      }
      if (!values.phone.trim()) {
        errors.phone = 'Phone number is required';
      } else if (!/^\+977-?\d{7,10}$/.test(values.phone)) {
        errors.phone = 'Please enter a valid Nepali phone number (e.g., +977-98XXXXXXXX)';
      }
      break;
    }
  }

  return errors;
}

function isStepComplete(step: number, values: BookingFormValues): boolean {
  return Object.keys(validateStep(step, values)).length === 0;
}

// ─── Default values ──────────────────────────────────────────────────────────

const DEFAULT_VALUES: BookingFormValues = {
  transportType: '',
  pickupLocation: '',
  destination: '',
  date: '',
  time: '',
  groupSize: 1,
  minBudget: 0,
  maxBudget: 0,
  specialRequirements: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Multi-step custom booking form for the Nepal travel platform.
 * Walks users through 5 steps: transport type, locations, date/time, group/budget, and contact info.
 * Validates each step before progressing, displays a step indicator and progress bar.
 */
export function BookingForm({
  initialValues,
  onSubmit,
  isSubmitting = false,
  className,
}: BookingFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [values, setValues] = useState<BookingFormValues>({
    ...DEFAULT_VALUES,
    ...initialValues,
  });
  const [errors, setErrors] = useState<StepErrors>({});
  const [touchedSteps, setTouchedSteps] = useState<Set<number>>(new Set());

  const progressPercent = useMemo(
    () => ((currentStep + 1) / STEP_COUNT) * 100,
    [currentStep],
  );

  const canProceed = useMemo(
    () => isStepComplete(currentStep, values),
    [currentStep, values],
  );

  // ── Handlers ───────────────────────────────────────────────────────────

  const handleFieldChange = useCallback(
    <K extends keyof BookingFormValues>(field: K, value: BookingFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      if (touchedSteps.has(currentStep)) {
        setErrors((prev) => {
          const newErrors = validateStep(currentStep, { ...values, [field]: value });
          const filtered: StepErrors = {};
          for (const key of Object.keys(prev)) {
            if (key !== field) {
              (filtered as Record<string, string>)[key] = (prev as Record<string, string>)[key];
            }
          }
          return { ...filtered, ...newErrors };
        });
      }
    },
    [currentStep, touchedSteps, values],
  );

  const handleNext = useCallback(() => {
    const stepErrors = validateStep(currentStep, values);
    setErrors(stepErrors);
    setTouchedSteps((prev) => new Set(prev).add(currentStep));

    if (Object.keys(stepErrors).length === 0 && currentStep < STEP_COUNT - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep, values]);

  const handlePrevious = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setErrors({});
    }
  }, [currentStep]);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      const stepErrors = validateStep(currentStep, values);
      setErrors(stepErrors);
      setTouchedSteps((prev) => new Set(prev).add(currentStep));

      if (Object.keys(stepErrors).length > 0) return;

      // Validate all steps before final submit
      for (let i = 0; i < STEP_COUNT; i++) {
        const allErrors = validateStep(i, values);
        if (Object.keys(allErrors).length > 0) {
          setCurrentStep(i);
          setErrors(allErrors);
          return;
        }
      }

      await onSubmit?.(values);
    },
    [currentStep, values, onSubmit],
  );

  // ── Render helpers ─────────────────────────────────────────────────────

  const renderTransportStep = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {TRANSPORT_OPTIONS.map((option) => {
        const Icon = option.icon;
        const isSelected = values.transportType === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => handleFieldChange('transportType', option.value)}
            className={cn(
              'flex flex-col items-center gap-3 rounded-xl border-2 p-5 text-center transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
              isSelected
                ? 'border-blue-500 bg-blue-50 shadow-sm'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm',
            )}
            aria-pressed={isSelected}
          >
            <div
              className={cn(
                'flex h-12 w-12 items-center justify-center rounded-full',
                isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500',
              )}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{option.label}</p>
              <p className="mt-0.5 text-xs text-gray-500">{option.description}</p>
            </div>
            {isSelected && <CheckCircle2 className="h-5 w-5 text-blue-600" aria-hidden="true" />}
          </button>
        );
      })}
      {errors.transportType && (
        <p className="col-span-full text-xs text-red-500" role="alert">
          {errors.transportType}
        </p>
      )}
    </div>
  );

  const renderLocationStep = () => (
    <div className="space-y-4">
      <Input
        id="pickupLocation"
        label="Pickup Location"
        placeholder="e.g., Kathmandu, Pokhara..."
        value={values.pickupLocation}
        onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('pickupLocation', e.target.value)}
        error={errors.pickupLocation}
        leftIcon={<MapPin className="h-4 w-4" />}
        required
      />
      <Input
        id="destination"
        label="Destination"
        placeholder="e.g., Everest Base Camp, Jomsom..."
        value={values.destination}
        onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('destination', e.target.value)}
        error={errors.destination}
        leftIcon={<MapPin className="h-4 w-4" />}
        required
      />
    </div>
  );

  const renderDateTimeStep = () => (
    <div className="space-y-4">
      <Input
        id="date"
        label="Travel Date"
        type="date"
        value={values.date}
        onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('date', e.target.value)}
        error={errors.date}
        leftIcon={<Calendar className="h-4 w-4" />}
        required
      />
      <Input
        id="time"
        label="Preferred Time"
        type="time"
        value={values.time}
        onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('time', e.target.value)}
        error={errors.time}
        leftIcon={<Clock className="h-4 w-4" />}
        required
      />
    </div>
  );

  const renderGroupBudgetStep = () => (
    <div className="space-y-4">
      <Select
        id="groupSize"
        label="Number of Passengers"
        value={String(values.groupSize)}
        onValueChange={(val: string) => handleFieldChange('groupSize', Number(val))}
        options={GROUP_SIZE_OPTIONS}
        error={errors.groupSize}
      />
      <div className="grid grid-cols-2 gap-4">
        <Select
          id="minBudget"
          label="Min. Budget"
          value={String(values.minBudget)}
          onValueChange={(val: string) => handleFieldChange('minBudget', Number(val))}
          options={BUDGET_OPTIONS}
          error={errors.minBudget}
        />
        <Select
          id="maxBudget"
          label="Max. Budget"
          value={String(values.maxBudget)}
          onValueChange={(val: string) => handleFieldChange('maxBudget', Number(val))}
          options={BUDGET_OPTIONS}
          error={errors.maxBudget}
        />
      </div>
      {values.maxBudget > 0 && (
        <p className="text-sm text-gray-500">
          Budget range: {formatPrice(values.minBudget)} — {formatPrice(values.maxBudget)}
        </p>
      )}
    </div>
  );

  const renderContactStep = () => (
    <div className="space-y-4">
      <Textarea
        id="specialRequirements"
        label="Special Requirements (Optional)"
        placeholder="Any specific requests, accessibility needs, dietary preferences..."
        value={values.specialRequirements}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          handleFieldChange('specialRequirements', e.target.value)
        }
        showCharCount
        maxLength={1000}
        rows={3}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          id="firstName"
          label="First Name"
          placeholder="John"
          value={values.firstName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('firstName', e.target.value)}
          error={errors.firstName}
          leftIcon={<User className="h-4 w-4" />}
          required
        />
        <Input
          id="lastName"
          label="Last Name"
          placeholder="Doe"
          value={values.lastName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('lastName', e.target.value)}
          error={errors.lastName}
          required
        />
      </div>
      <Input
        id="email"
        label="Email Address"
        type="email"
        placeholder="john@example.com"
        value={values.email}
        onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('email', e.target.value)}
        error={errors.email}
        leftIcon={<Mail className="h-4 w-4" />}
        required
      />
      <Input
        id="phone"
        label="Phone Number"
        type="tel"
        placeholder="+977-98XXXXXXXX"
        value={values.phone}
        onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('phone', e.target.value)}
        error={errors.phone}
        leftIcon={<Phone className="h-4 w-4" />}
        required
      />
    </div>
  );

  const stepRenderers = [
    renderTransportStep,
    renderLocationStep,
    renderDateTimeStep,
    renderGroupBudgetStep,
    renderContactStep,
  ];

  return (
    <Card className={cn('w-full max-w-3xl mx-auto', className)} variant="elevated" padding="lg">
      <CardHeader>
        <CardTitle>Custom Booking</CardTitle>
        <CardDescription>
          Tell us about your trip and we&apos;ll put together the perfect package.
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-2">
        {/* ── Step Indicator ─────────────────────────────────────────── */}
        <nav aria-label="Booking progress" className="mb-6">
          <ol className="flex items-center justify-between">
            {STEP_LABELS.map((label, index) => {
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;
              return (
                <li key={label} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (index < currentStep) {
                        setCurrentStep(index);
                        setErrors({});
                      }
                    }}
                    disabled={index > currentStep}
                    className={cn(
                      'flex items-center gap-1.5 text-xs font-medium transition-colors',
                      isActive && 'text-blue-600',
                      isCompleted && 'text-green-600 cursor-pointer hover:text-green-700',
                      !isActive && !isCompleted && 'text-gray-400',
                    )}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Circle
                        className={cn('h-5 w-5', isActive && 'text-blue-600')}
                        aria-hidden="true"
                      />
                    )}
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                  {index < STEP_COUNT - 1 && (
                    <span
                      className={cn(
                        'mx-2 h-px w-6 sm:w-12',
                        index < currentStep ? 'bg-green-400' : 'bg-gray-200',
                      )}
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* ── Progress Bar ───────────────────────────────────────────── */}
        <div className="mb-6 h-1.5 w-full rounded-full bg-gray-200" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
          <motion.div
            className="h-full rounded-full bg-blue-600"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          />
        </div>

        {/* ── Step Number ────────────────────────────────────────────── */}
        <p className="mb-4 text-sm font-medium text-gray-500">
          Step {currentStep + 1} of {STEP_COUNT}
        </p>

        {/* ── Step Content ───────────────────────────────────────────── */}
        <form onSubmit={handleSubmit} noValidate>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {stepRenderers[currentStep]()}
            </motion.div>
          </AnimatePresence>

          {/* ── Navigation Buttons ───────────────────────────────────── */}
          <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Previous
            </Button>

            {currentStep < STEP_COUNT - 1 ? (
              <Button
                type="button"
                variant="primary"
                onClick={handleNext}
                disabled={!canProceed}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Next
              </Button>
            ) : (
              <Button
                type="submit"
                variant="primary"
                loading={isSubmitting}
                disabled={!canProceed}
                rightIcon={!isSubmitting ? <Send className="h-4 w-4" /> : undefined}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Booking'}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
