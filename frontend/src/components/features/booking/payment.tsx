/**
 * Payment method selection & processing component for Yakspirit Adventures platform
 * @module Components/Features/Booking/Payment
 * @description Payment form supporting Stripe (card), eSewa, Khalti, Connect IPS,
 * and Bank Transfer. Includes card payment placeholder, QR/ID input for wallets,
 * bank transfer details display, processing state, and success/error states.
 * 'use client'
 */

'use client';

import { useState, useCallback, type ReactNode, type ChangeEvent } from 'react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PaymentMethod } from '@/types/common';
import {
  CreditCard,
  Smartphone,
  Building2,
  Landmark,
  CheckCircle2,
  XCircle,
  Loader2,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

/** Payment method configuration */
interface PaymentMethodConfig {
  id: PaymentMethod;
  label: string;
  description: string;
  icon: ReactNode;
}

/** Component props */
export interface PaymentProps {
  /** Total amount to charge */
  amount: number;
  /** Currency code (default NPR) */
  currency?: string;
  /** Callback on successful payment */
  onPaymentComplete?: (method: PaymentMethod, transactionId: string) => void;
  /** Callback when payment fails */
  onPaymentError?: (error: string) => void;
  /** Additional class names */
  className?: string;
}

/** Payment processing state */
type PaymentState = 'idle' | 'processing' | 'success' | 'error';

/** Bank transfer detail entry */
interface BankDetail {
  label: string;
  value: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const PAYMENT_METHODS: PaymentMethodConfig[] = [
  {
    id: PaymentMethod.STRIPE,
    label: 'Credit / Debit Card',
    description: 'Pay securely via Stripe',
    icon: <CreditCard className="h-5 w-5" />,
  },
  {
    id: PaymentMethod.ESEWA,
    label: 'eSewa',
    description: 'Pay with eSewa wallet',
    icon: <Smartphone className="h-5 w-5" />,
  },
  {
    id: PaymentMethod.KHALTI,
    label: 'Khalti',
    description: 'Pay with Khalti digital wallet',
    icon: <Smartphone className="h-5 w-5" />,
  },
  {
    id: PaymentMethod.CONNECT_IPS,
    label: 'Connect IPS',
    description: 'Online banking via Connect IPS',
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    id: PaymentMethod.BANK_TRANSFER,
    label: 'Bank Transfer',
    description: 'Direct bank transfer / deposit',
    icon: <Landmark className="h-5 w-5" />,
  },
];

const BANK_DETAILS: BankDetail[] = [
  { label: 'Bank', value: 'Nepal Investment Bank Limited' },
  { label: 'Account Name', value: 'Yakspirit Adventures Pvt. Ltd.' },
  { label: 'Account Number', value: 'XXXX-XXXX-XXXX' },
  { label: 'Branch', value: 'Thamel, Kathmandu' },
  { label: 'SWIFT Code', value: 'NIBLNPKT' },
];

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Payment component supporting multiple Nepal-centric payment methods.
 * Manages method selection, payment details input, processing state,
 * and success/error feedback. Designed as a standalone payment widget.
 */
export function Payment({
  amount,
  currency = 'NPR',
  onPaymentComplete,
  onPaymentError,
  className,
}: PaymentProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [paymentState, setPaymentState] = useState<PaymentState>('idle');
  const [transactionRef, setTransactionRef] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Card form state (placeholder)
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  // Wallet ID / transaction ID
  const [walletTransactionId, setWalletTransactionId] = useState('');

  const currencySymbol = currency === 'NPR' ? 'Rs.' : '$';

  const handleCopy = useCallback(
    async (label: string, value: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopiedField(label);
        setTimeout(() => setCopiedField(null), 2000);
      } catch {
        // Clipboard API not available
      }
    },
    [],
  );

  const handlePay = useCallback(async () => {
    if (!selectedMethod) return;

    setPaymentState('processing');
    setErrorMessage(null);

    // Simulate payment processing
    try {
      await new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          // Simulate 90% success rate
          if (Math.random() > 0.1) {
            const txId = `TXN-${Date.now().toString(36).toUpperCase()}`;
            setTransactionRef(txId);
            setPaymentState('success');
            onPaymentComplete?.(selectedMethod, txId);
            resolve();
          } else {
            reject(new Error('Payment declined. Please try a different payment method.'));
          }
        }, 2000);
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Payment failed. Please try again.';
      setErrorMessage(message);
      setPaymentState('error');
      onPaymentError?.(message);
    }
  }, [selectedMethod, onPaymentComplete, onPaymentError]);

  const handleReset = useCallback(() => {
    setPaymentState('idle');
    setErrorMessage(null);
    setTransactionRef('');
  }, []);

  // ── Render helpers ──────────────────────────────────────────────────

  const renderMethodSelector = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {PAYMENT_METHODS.map((method) => {
        const isSelected = selectedMethod === method.id;
        return (
          <button
            key={method.id}
            type="button"
            onClick={() => {
              setSelectedMethod(method.id);
              setErrorMessage(null);
            }}
            className={cn(
              'flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
              isSelected
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300',
            )}
            aria-pressed={isSelected}
          >
            <div
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500',
              )}
            >
              {method.icon}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-gray-900">{method.label}</p>
              <p className="text-xs text-gray-500 truncate">{method.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderCardForm = () => (
    <div className="space-y-3 mt-4">
      <Input
        id="cardNumber"
        label="Card Number"
        placeholder="4242 4242 4242 4242"
        value={cardNumber}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())
        }
        maxLength={19}
        leftIcon={<CreditCard className="h-4 w-4" />}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          id="cardExpiry"
          label="Expiry Date"
          placeholder="MM/YY"
          value={cardExpiry}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            const raw = e.target.value.replace(/\D/g, '');
            if (raw.length <= 4) {
              setCardExpiry(raw.length > 2 ? `${raw.slice(0, 2)}/${raw.slice(2)}` : raw);
            }
          }}
          maxLength={5}
        />
        <Input
          id="cardCvc"
          label="CVC"
          placeholder="123"
          value={cardCvc}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))
          }
          maxLength={4}
        />
      </div>
      <p className="text-xs text-gray-400">
        This is a placeholder — Stripe Elements integration required for production.
      </p>
    </div>
  );

  const renderWalletForm = () => (
    <div className="space-y-3 mt-4">
      <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-center">
        <Smartphone className="mx-auto h-10 w-10 text-gray-400" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-gray-700">
          {selectedMethod === 'esewa' ? 'eSewa' : 'Khalti'} Payment
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Send payment to the merchant ID shown below, then enter the transaction ID.
        </p>
        <div className="mt-3 inline-block rounded-lg bg-white px-4 py-2 text-sm font-mono font-bold text-gray-900 border border-gray-200">
          {selectedMethod === 'esewa' ? '98XXXXXXXX' : 'KHALTI-MERCHANT-ID'}
        </div>
      </div>
      <Input
        id="walletTxnId"
        label="Transaction ID"
        placeholder="Enter the transaction / reference ID"
        value={walletTransactionId}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setWalletTransactionId(e.target.value)}
        required
      />
    </div>
  );

  const renderConnectIpsForm = () => (
    <div className="space-y-3 mt-4">
      <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-center">
        <Building2 className="mx-auto h-10 w-10 text-gray-400" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-gray-700">Connect IPS</p>
        <p className="mt-1 text-xs text-gray-500">
          You will be redirected to your bank&apos;s Connect IPS page to complete payment.
        </p>
      </div>
    </div>
  );

  const renderBankTransferForm = () => (
    <div className="space-y-3 mt-4">
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <p className="mb-3 text-sm font-medium text-gray-700">Bank Account Details</p>
        <dl className="space-y-2">
          {BANK_DETAILS.map((detail) => (
            <div key={detail.label} className="flex items-center justify-between gap-2">
              <dt className="text-xs text-gray-500 min-w-[6rem]">{detail.label}</dt>
              <dd className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">{detail.value}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(detail.label, detail.value)}
                  className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={`Copy ${detail.label}`}
                >
                  {copiedField === detail.label ? (
                    <Check className="h-3.5 w-3.5 text-green-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
        <p className="font-medium">Important:</p>
        <p>Please use your booking reference as the payment remark. Transfer may take 1&ndash;2 business days to reflect.</p>
      </div>
    </div>
  );

  const renderPaymentForm = () => {
    switch (selectedMethod) {
      case 'stripe':
        return renderCardForm();
      case 'esewa':
      case 'khalti':
        return renderWalletForm();
      case 'connect_ips':
        return renderConnectIpsForm();
      case 'bank_transfer':
        return renderBankTransferForm();
      default:
        return null;
    }
  };

  // ── Success state ────────────────────────────────────────────────────
  if (paymentState === 'success') {
    return (
      <Card className={cn('w-full max-w-lg mx-auto text-center', className)} variant="elevated" padding="lg">
        <CardContent className="flex flex-col items-center gap-4 pt-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle>Payment Successful</CardTitle>
          <CardDescription>
            Your payment of {currencySymbol} {amount.toLocaleString('en-IN')} has been processed.
          </CardDescription>
          {transactionRef && (
            <Badge variant="success" className="text-sm">
              Ref: {transactionRef}
            </Badge>
          )}
          <Button variant="primary" onClick={handleReset} className="mt-2">
            Done
          </Button>
        </CardContent>
      </Card>
    );
  }

  // ── Error state ──────────────────────────────────────────────────────
  if (paymentState === 'error') {
    return (
      <Card className={cn('w-full max-w-lg mx-auto text-center', className)} variant="elevated" padding="lg">
        <CardContent className="flex flex-col items-center gap-4 pt-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <XCircle className="h-8 w-8 text-red-600" />
          </div>
          <CardTitle>Payment Failed</CardTitle>
          <CardDescription>{errorMessage ?? 'An unexpected error occurred.'}</CardDescription>
          <Button variant="primary" onClick={handleReset} className="mt-2">
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  // ── Main payment UI ──────────────────────────────────────────────────
  return (
    <Card className={cn('w-full max-w-lg mx-auto', className)} variant="elevated" padding="lg">
      <CardHeader>
        <CardTitle>Complete Payment</CardTitle>
        <CardDescription>
          Total: {currencySymbol} {amount.toLocaleString('en-IN')}
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-2 space-y-5">
        <p className="text-sm font-medium text-gray-700">Select Payment Method</p>
        {renderMethodSelector()}

        {selectedMethod && (
          <>
            <Separator />
            {renderPaymentForm()}

            {errorMessage && (
              <div
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <Button
              type="button"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handlePay}
              loading={paymentState === 'processing'}
              disabled={paymentState === 'processing'}
            >
              {paymentState === 'processing'
                ? 'Processing Payment...'
                : `Pay ${currencySymbol} ${amount.toLocaleString('en-IN')}`}
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
