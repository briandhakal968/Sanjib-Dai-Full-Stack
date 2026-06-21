'use client';

import { useState, useCallback, useRef, type FormEvent, type ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronRight, ChevronLeft, Send, User, Calendar, MapPin, BedSingle, Wallet } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface PlanYourTripValues {
  travelGroup: 'single' | 'group' | 'not-sure';
  numberOfPeople: string;
  dateType: 'exact' | 'certain' | 'later';
  arrivalDate: string;
  departureDate: string;
  travelMonth: string;
  destination: string;
  activity: string;
  packages: string[];
  accommodation: 'basic' | 'luxury' | 'tents' | 'self';
  budgetType: 'budget' | 'later';
  minBudget: number;
  maxBudget: number;
  fullName: string;
  country: string;
  email: string;
  phone: string;
  message: string;
}

export interface PlanYourTripFormProps {
  onSubmit?: (values: PlanYourTripValues) => void | Promise<void>;
  isSubmitting?: boolean;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const STEPS = [
  { id: 0, label: 'Travellers', icon: User, question: 'How are you travelling?' },
  { id: 1, label: 'Dates', icon: Calendar, question: 'When are you travelling?' },
  { id: 2, label: 'Destination', icon: MapPin, question: 'Where do you want to go?' },
  { id: 3, label: 'Stay', icon: BedSingle, question: 'What accommodation do you prefer?' },
  { id: 4, label: 'Budget', icon: Wallet, question: 'What about your budget?' },
  { id: 5, label: 'Contact', icon: Send, question: 'Please add your details.' },
];

const DESTINATIONS = [
  { value: 'everest', label: 'Everest Region' },
  { value: 'annapurna', label: 'Annapurna Region' },
  { value: 'langtang', label: 'Langtang Region' },
  { value: 'manaslu', label: 'Manaslu Region' },
  { value: 'mustang', label: 'Upper Mustang' },
  { value: 'kanchenjunga', label: 'Kanchenjunga Region' },
];

const ACTIVITIES: Record<string, { value: string; label: string }[]> = {
  everest: [
    { value: 'trekking', label: 'Trekking' },
    { value: 'peak-climbing', label: 'Peak Climbing' },
    { value: 'expedition', label: 'Expedition' },
  ],
  annapurna: [
    { value: 'trekking', label: 'Trekking' },
    { value: 'peak-climbing', label: 'Peak Climbing' },
    { value: 'mountain-biking', label: 'Mountain Biking' },
  ],
  langtang: [
    { value: 'trekking', label: 'Trekking' },
    { value: 'peak-climbing', label: 'Peak Climbing' },
  ],
  manaslu: [
    { value: 'trekking', label: 'Trekking' },
    { value: 'peak-climbing', label: 'Peak Climbing' },
  ],
  mustang: [
    { value: 'trekking', label: 'Trekking' },
    { value: 'mountain-biking', label: 'Mountain Biking' },
  ],
  kanchenjunga: [
    { value: 'trekking', label: 'Trekking' },
    { value: 'peak-climbing', label: 'Peak Climbing' },
  ],
};

const PACKAGES: Record<string, string[]> = {
  'everest-trekking': ['Everest Base Camp Trek', 'Gokyo Lakes Trek', 'Three Passes Trek'],
  'everest-peak-climbing': ['Island Peak Climbing', 'Mera Peak Climbing', 'Lobuche Peak Climbing'],
  'everest-expedition': ['Everest Expedition', 'Lhotse Expedition'],
  'annapurna-trekking': ['Annapurna Base Camp Trek', 'Annapurna Circuit Trek', 'Mardi Himal Trek'],
  'annapurna-peak-climbing': ['Mardi Himal Peak', 'Tent Peak Climbing'],
  'annapurna-mountain-biking': ['Annapurna Circuit Biking', 'Pokhara Valley Biking'],
  'langtang-trekking': ['Langtang Valley Trek', 'Tamang Heritage Trek'],
  'langtang-peak-climbing': ['Yala Peak Climbing'],
  'manaslu-trekking': ['Manaslu Circuit Trek', 'Tsum Valley Trek'],
  'manaslu-peak-climbing': ['Larkya Peak Climbing'],
  'mustang-trekking': ['Upper Mustang Trek', 'Lower Mustang Trek'],
  'mustang-mountain-biking': ['Mustang Mountain Biking'],
  'kanchenjunga-trekking': ['Kanchenjunga Base Camp Trek'],
  'kanchenjunga-peak-climbing': ['Kanchenjunga Climbing'],
};

const ACCOMMODATION_OPTIONS = [
  { value: 'basic', label: 'Basic Tea Houses' },
  { value: 'luxury', label: 'Luxury Lodges' },
  { value: 'tents', label: 'Tented Camps' },
  { value: 'self', label: 'Self Book' },
];

const DEFAULT_VALUES: PlanYourTripValues = {
  travelGroup: 'single',
  numberOfPeople: '1',
  dateType: 'exact',
  arrivalDate: '',
  departureDate: '',
  travelMonth: '',
  destination: '',
  activity: '',
  packages: [],
  accommodation: 'basic',
  budgetType: 'budget',
  minBudget: 1000,
  maxBudget: 10000,
  fullName: '',
  country: '',
  email: '',
  phone: '',
  message: '',
};

// ─── Date Input ───────────────────────────────────────────────────────────────

interface DateInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}

function DateInput({ id, label, value, onChange, error, required }: DateInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.focus();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (inputRef.current as any)?.showPicker?.();
  };

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      <div
        onClick={handleClick}
        className={cn(
          'relative flex h-12 w-full cursor-pointer items-center justify-between rounded-lg border bg-white px-4 transition-colors hover:border-gold-400 focus-within:border-gold-500 focus-within:ring-2 focus-within:ring-gold-500/20',
          error ? 'border-red-500' : 'border-gray-400'
        )}
      >
        <span className={cn('text-sm', value ? 'text-gray-900' : 'text-gray-400')}>
          {value || 'Select date'}
        </span>
        <Calendar className="h-5 w-5 text-gold-500" aria-hidden="true" />
        <input
          ref={inputRef}
          id={id}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only"
          required={required}
          aria-invalid={!!error || undefined}
        />
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Validation ──────────────────────────────────────────────────────────────

function validateStep(step: number, values: PlanYourTripValues): Record<string, string> {
  const errors: Record<string, string> = {};

  switch (step) {
    case 0: {
      if (!values.travelGroup) errors.travelGroup = 'Please select a travel group type';
      if (!values.numberOfPeople) errors.numberOfPeople = 'Please select number of people';
      break;
    }
    case 1: {
      if (values.dateType === 'exact') {
        if (!values.arrivalDate) errors.arrivalDate = 'Arrival date is required';
        if (!values.departureDate) errors.departureDate = 'Departure date is required';
        if (values.arrivalDate && values.departureDate && values.arrivalDate >= values.departureDate) {
          errors.departureDate = 'Departure must be after arrival';
        }
      }
      if (values.dateType === 'certain' && !values.travelMonth) {
        errors.travelMonth = 'Please select a travel month';
      }
      break;
    }
    case 2: {
      if (!values.destination) errors.destination = 'Please select a destination';
      if (!values.activity) errors.activity = 'Please select an activity';
      break;
    }
    case 3: {
      if (!values.accommodation) errors.accommodation = 'Please select accommodation';
      break;
    }
    case 4: {
      if (values.budgetType === 'budget') {
        if (values.minBudget <= 0) errors.minBudget = 'Minimum budget is required';
        if (values.maxBudget <= 0) errors.maxBudget = 'Maximum budget is required';
        if (values.minBudget > values.maxBudget) errors.maxBudget = 'Maximum must exceed minimum';
      }
      break;
    }
    case 5: {
      if (!values.fullName.trim()) errors.fullName = 'Full name is required';
      if (!values.country.trim()) errors.country = 'Country is required';
      if (!values.email.trim()) {
        errors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = 'Please enter a valid email';
      }
      if (!values.phone.trim()) errors.phone = 'Phone number is required';
      break;
    }
  }

  return errors;
}

function peopleOptions(group: PlanYourTripValues['travelGroup']) {
  if (group === 'single') return [{ value: '1', label: '1 Person' }];
  if (group === 'not-sure') return [{ value: 'decide-later', label: 'Decide Later' }];
  return Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 2),
    label: `${i + 2} People`,
  }));
}

// ─── Component ───────────────────────────────────────────────────────────────

export function PlanYourTripForm({ onSubmit, isSubmitting = false }: PlanYourTripFormProps) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<PlanYourTripValues>(DEFAULT_VALUES);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Set<number>>(new Set());

  const updateValue = useCallback(<K extends keyof PlanYourTripValues>(
    field: K,
    value: PlanYourTripValues[K]
  ) => {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      // Reset dependent fields
      if (field === 'travelGroup') {
        next.numberOfPeople = value === 'single' ? '1' : value === 'not-sure' ? 'decide-later' : '2';
      }
      if (field === 'destination') {
        next.activity = '';
        next.packages = [];
      }
      if (field === 'activity') {
        next.packages = [];
      }
      return next;
    });
    if (touched.has(step)) {
      setErrors(validateStep(step, { ...values, [field]: value } as PlanYourTripValues));
    }
  }, [step, touched, values]);

  const handleNext = useCallback(() => {
    const stepErrors = validateStep(step, values);
    setErrors(stepErrors);
    setTouched((prev) => new Set(prev).add(step));
    if (Object.keys(stepErrors).length === 0 && step < STEPS.length - 1) {
      setStep((prev) => prev + 1);
    }
  }, [step, values]);

  const handleBack = useCallback(() => {
    if (step > 0) setStep((prev) => prev - 1);
  }, [step]);

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    const stepErrors = validateStep(step, values);
    setErrors(stepErrors);
    setTouched((prev) => new Set(prev).add(step));
    if (Object.keys(stepErrors).length > 0) return;

    for (let i = 0; i < STEPS.length; i++) {
      const errs = validateStep(i, values);
      if (Object.keys(errs).length > 0) {
        setStep(i);
        setErrors(errs);
        return;
      }
    }

    await onSubmit?.(values);
  }, [step, values, onSubmit]);

  const togglePackage = useCallback((pkg: string) => {
    setValues((prev) => {
      const packages = prev.packages.includes(pkg)
        ? prev.packages.filter((p) => p !== pkg)
        : [...prev.packages, pkg];
      return { ...prev, packages };
    });
  }, []);

  const packageKey = `${values.destination}-${values.activity}`;
  const availablePackages = PACKAGES[packageKey] ?? [];
  const availableActivities = values.destination ? ACTIVITIES[values.destination] ?? [] : [];

  // ── Render steps ───────────────────────────────────────────────────────────

  const renderStep0 = () => (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-semibold text-gray-700">Travel group</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { value: 'single', label: 'Solo', description: 'Just me' },
            { value: 'group', label: 'Group', description: 'Family or friends' },
            { value: 'not-sure', label: 'Not Sure', description: 'Decide later' },
          ].map((option) => {
            const selected = values.travelGroup === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateValue('travelGroup', option.value as PlanYourTripValues['travelGroup'])}
                className={cn(
                  'flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all',
                  selected
                    ? 'border-gold-500 bg-gold-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                )}
              >
                <span className="font-bold text-gray-900">{option.label}</span>
                <span className="text-xs text-gray-500">{option.description}</span>
              </button>
            );
          })}
        </div>
        {errors.travelGroup && <p className="mt-2 text-xs text-red-500">{errors.travelGroup}</p>}
      </div>

      <div>
        <label htmlFor="numberOfPeople" className="mb-2 block text-sm font-semibold text-gray-700">
          Number of people
        </label>
        <select
          id="numberOfPeople"
          value={values.numberOfPeople}
          onChange={(e) => updateValue('numberOfPeople', e.target.value)}
          className="w-full rounded-lg border border-gray-400 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
        >
          {peopleOptions(values.travelGroup).map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        {errors.numberOfPeople && <p className="mt-2 text-xs text-red-500">{errors.numberOfPeople}</p>}
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-semibold text-gray-700">Date preference</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { value: 'exact', label: 'Exact Date', description: 'I know my dates' },
            { value: 'certain', label: 'Certain Month', description: 'Flexible within a month' },
            { value: 'later', label: 'Decide Later', description: 'Not sure yet' },
          ].map((option) => {
            const selected = values.dateType === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateValue('dateType', option.value as PlanYourTripValues['dateType'])}
                className={cn(
                  'flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all',
                  selected
                    ? 'border-gold-500 bg-gold-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                )}
              >
                <span className="font-bold text-gray-900">{option.label}</span>
                <span className="text-xs text-gray-500">{option.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      {values.dateType === 'exact' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DateInput
            id="arrivalDate"
            label="Arrival date"
            value={values.arrivalDate}
            onChange={(value) => updateValue('arrivalDate', value)}
            error={errors.arrivalDate}
            required
          />
          <DateInput
            id="departureDate"
            label="Departure date"
            value={values.departureDate}
            onChange={(value) => updateValue('departureDate', value)}
            error={errors.departureDate}
            required
          />
        </div>
      )}

      {values.dateType === 'certain' && (
        <Input
          id="travelMonth"
          label="Preferred travel month"
          type="month"
          value={values.travelMonth}
          onChange={(e: ChangeEvent<HTMLInputElement>) => updateValue('travelMonth', e.target.value)}
          error={errors.travelMonth}
          required
          className="border-gray-400"
        />
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-semibold text-gray-700">Destination</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {DESTINATIONS.map((dest) => {
            const selected = values.destination === dest.value;
            return (
              <button
                key={dest.value}
                type="button"
                onClick={() => updateValue('destination', dest.value)}
                className={cn(
                  'rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold transition-all',
                  selected
                    ? 'border-gold-500 bg-gold-50 text-navy-900'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                )}
              >
                {dest.label}
              </button>
            );
          })}
        </div>
        {errors.destination && <p className="mt-2 text-xs text-red-500">{errors.destination}</p>}
      </div>

      {availableActivities.length > 0 && (
        <div>
          <p className="mb-3 text-sm font-semibold text-gray-700">Activity</p>
          <div className="flex flex-wrap gap-3">
            {availableActivities.map((activity) => {
              const selected = values.activity === activity.value;
              return (
                <button
                  key={activity.value}
                  type="button"
                  onClick={() => updateValue('activity', activity.value)}
                  className={cn(
                    'rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all',
                    selected
                      ? 'border-gold-500 bg-gold-50 text-navy-900'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  )}
                >
                  {activity.label}
                </button>
              );
            })}
          </div>
          {errors.activity && <p className="mt-2 text-xs text-red-500">{errors.activity}</p>}
        </div>
      )}

      {values.activity && availablePackages.length > 0 && (
        <div>
          <p className="mb-3 text-sm font-semibold text-gray-700">Packages (select all that interest you)</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {availablePackages.map((pkg) => {
              const selected = values.packages.includes(pkg);
              return (
                <button
                  key={pkg}
                  type="button"
                  onClick={() => togglePackage(pkg)}
                  className={cn(
                    'flex items-center gap-3 rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-all',
                    selected
                      ? 'border-gold-500 bg-gold-50 text-navy-900'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  )}
                >
                  <span className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded border',
                    selected ? 'border-gold-500 bg-gold-500 text-white' : 'border-gray-300'
                  )}>
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                  {pkg}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-semibold text-gray-700">Accommodation preference</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ACCOMMODATION_OPTIONS.map((option) => {
            const selected = values.accommodation === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateValue('accommodation', option.value as PlanYourTripValues['accommodation'])}
                className={cn(
                  'flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all',
                  selected
                    ? 'border-gold-500 bg-gold-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                )}
              >
                <span className={cn(
                  'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                  selected ? 'border-gold-500 bg-gold-500 text-white' : 'border-gray-300'
                )}>
                  {selected && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="font-semibold text-gray-900">{option.label}</span>
              </button>
            );
          })}
        </div>
        {errors.accommodation && <p className="mt-2 text-xs text-red-500">{errors.accommodation}</p>}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-semibold text-gray-700">Budget preference</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { value: 'budget', label: 'I have a budget', description: 'Set a per-person budget range' },
            { value: 'later', label: 'Decide Later', description: 'Discuss budget with our team' },
          ].map((option) => {
            const selected = values.budgetType === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateValue('budgetType', option.value as PlanYourTripValues['budgetType'])}
                className={cn(
                  'flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all',
                  selected
                    ? 'border-gold-500 bg-gold-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                )}
              >
                <span className="font-bold text-gray-900">{option.label}</span>
                <span className="text-xs text-gray-500">{option.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      {values.budgetType === 'budget' && (
        <div className="space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Budget range</span>
            <span className="text-sm font-extrabold text-gold-500">
              ${values.minBudget.toLocaleString()} - ${values.maxBudget.toLocaleString()}
            </span>
          </div>
          <div className="space-y-4">
            <div>
              <label htmlFor="minBudget" className="mb-1 block text-xs font-medium text-gray-600">Minimum</label>
              <input
                id="minBudget"
                type="range"
                min={500}
                max={50000}
                step={500}
                value={values.minBudget}
                onChange={(e) => updateValue('minBudget', Number(e.target.value))}
                className="w-full accent-gold-500"
              />
            </div>
            <div>
              <label htmlFor="maxBudget" className="mb-1 block text-xs font-medium text-gray-600">Maximum</label>
              <input
                id="maxBudget"
                type="range"
                min={1000}
                max={100000}
                step={500}
                value={values.maxBudget}
                onChange={(e) => updateValue('maxBudget', Number(e.target.value))}
                className="w-full accent-gold-500"
              />
            </div>
          </div>
          {(errors.minBudget || errors.maxBudget) && (
            <p className="text-xs text-red-500">{errors.minBudget || errors.maxBudget}</p>
          )}
        </div>
      )}
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          id="fullName"
          label="Full name"
          value={values.fullName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => updateValue('fullName', e.target.value)}
          error={errors.fullName}
          required
          className="border-gray-400"
        />
        <Input
          id="country"
          label="Country"
          value={values.country}
          onChange={(e: ChangeEvent<HTMLInputElement>) => updateValue('country', e.target.value)}
          error={errors.country}
          required
          className="border-gray-400"
        />
      </div>
      <Input
        id="email"
        label="Email address"
        type="email"
        value={values.email}
        onChange={(e: ChangeEvent<HTMLInputElement>) => updateValue('email', e.target.value)}
        error={errors.email}
        required
        className="border-gray-400"
      />
      <Input
        id="phone"
        label="Phone number"
        type="tel"
        value={values.phone}
        onChange={(e: ChangeEvent<HTMLInputElement>) => updateValue('phone', e.target.value)}
        error={errors.phone}
        required
        className="border-gray-400"
      />
      <Textarea
        id="message"
        label="Additional message (optional)"
        value={values.message}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => updateValue('message', e.target.value)}
        rows={4}
        className="border-gray-400"
      />
    </div>
  );

  const stepRenderers = [renderStep0, renderStep1, renderStep2, renderStep3, renderStep4, renderStep5];

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Step tabs */}
      <div className="mb-8 overflow-x-auto">
        <div className="flex min-w-max items-center justify-center gap-2">
          {STEPS.map((s, index) => {
            const Icon = s.icon;
            const active = index === step;
            const completed = index < step;
            return (
              <div key={s.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (index < step) {
                      setStep(index);
                      setErrors({});
                    }
                  }}
                  disabled={index > step}
                  className={cn(
                    'flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all',
                    active
                      ? 'bg-[#FD4620] text-white shadow-md ring-2 ring-[#FD4620]/30'
                      : completed
                        ? 'bg-navy-800 text-white'
                        : 'bg-white/80 text-gray-500 border border-gray-300 shadow-sm'
                  )}
                >
                  {completed ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
                {index < STEPS.length - 1 && (
                  <ChevronRight className="mx-1 h-4 w-4 text-gray-400" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form card */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="rounded-2xl border-2 border-gray-300 bg-white p-6 shadow-lg sm:p-8">
          <div className="mb-6 border-b border-gray-100 pb-4">
            <h2 className="text-2xl font-extrabold text-navy-900">{STEPS[step].question}</h2>
            <p className="mt-1 text-sm text-gray-500">
              Step {step + 1} of {STEPS.length}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {stepRenderers[step]()}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={step === 0}
              leftIcon={<ChevronLeft className="h-4 w-4" />}
            >
              Back
            </Button>

            {step < STEPS.length - 1 ? (
              <Button
                type="button"
                variant="primary"
                onClick={handleNext}
                className="bg-[#FD4620] text-white hover:bg-[#ca3719]"
                rightIcon={<ChevronRight className="h-4 w-4" />}
              >
                Next
              </Button>
            ) : (
              <Button
                type="submit"
                variant="primary"
                loading={isSubmitting}
                className="bg-[#FD4620] text-white hover:bg-[#ca3719]"
                rightIcon={!isSubmitting ? <Send className="h-4 w-4" /> : undefined}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
