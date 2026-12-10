import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AlertTriangle, CheckCircle2, Loader2, Mail, Phone, Send } from 'lucide-react';
import { businessData } from '../../data/businessData';

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Menu Information',
  'Breakfast Enquiry',
  'Pizza Enquiry',
  'Takeaway Enquiry',
  'Dietary Requirements',
  'Customer Feedback',
  'Other',
];

export default function ContactForm() {
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const [validatedDraft, setValidatedDraft] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      enquiryType: 'General Enquiry',
      subject: '',
      message: '',
      privacyConsent: false,
    },
  });

  const hasEndpoint = Boolean(businessData.contactFormEndpoint);

  const onSubmit = async (data) => {
    setSubmitState({ status: 'idle', message: '' });
    setValidatedDraft(null);

    if (!hasEndpoint) {
      // Never show a false success message when no backend/email endpoint is connected
      setValidatedDraft(data);
      setSubmitState({
        status: 'unconfigured',
        message:
          'Online form delivery requires a connected email service endpoint. Your enquiry has been validated—please send it directly using your email app or call our café team.',
      });
      return;
    }

    try {
      const response = await fetch(businessData.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('We could not send your enquiry right now.');
      }

      setSubmitState({
        status: 'success',
        message:
          'Thank you for getting in touch. Your message has been sent to the Cummins Corner Café team.',
      });
      reset();
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Something went wrong while sending your enquiry. Please call 08 8676 2011 or email cumminscafe9@gmail.com directly.',
      });
    }
  };

  const buildMailtoHref = () => {
    if (!validatedDraft) return businessData.email.href;
    const subject = encodeURIComponent(
      `[${validatedDraft.enquiryType}] ${validatedDraft.subject}`,
    );
    const body = encodeURIComponent(
      `Name: ${validatedDraft.fullName}\nEmail: ${validatedDraft.email}\nPhone: ${validatedDraft.phone || 'Not provided'}\nEnquiry Type: ${validatedDraft.enquiryType}\n\n${validatedDraft.message}`,
    );
    return `mailto:${businessData.email.display}?subject=${subject}&body=${body}`;
  };

  const inputBase =
    'mt-1.5 w-full rounded-2xl border bg-[#FAF7F0]/60 px-4 py-3 font-body text-sm text-[#202923] placeholder:text-[#657068]/70 transition-colors focus:bg-[#FFFFFF] focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10"
    >
      <div className="mb-6">
        <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
          Send an Enquiry
        </p>
        <h2 className="mt-1 font-editorial text-2xl font-bold text-[#183D32] sm:text-3xl">
          Message Cummins Corner Café
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block font-nav text-xs font-semibold text-[#183D32]">
            Full Name <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBase} ${errors.fullName ? 'border-rose-600' : 'border-[#DCE2D8] focus:border-[#C6A15B]'}`}
            {...register('fullName', {
              required: 'Please enter your full name.',
              minLength: { value: 2, message: 'Name must be at least 2 characters.' },
            })}
          />
          {errors.fullName && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block font-nav text-xs font-semibold text-[#183D32]">
            Email Address <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${errors.email ? 'border-rose-600' : 'border-[#DCE2D8] focus:border-[#C6A15B]'}`}
            {...register('email', {
              required: 'Please enter your email address.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email address.',
              },
            })}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block font-nav text-xs font-semibold text-[#183D32]">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g. 0400 000 000"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} ${errors.phone ? 'border-rose-600' : 'border-[#DCE2D8] focus:border-[#C6A15B]'}`}
            {...register('phone', {
              pattern: {
                value: /^[0-9+\s()-]{6,20}$/,
                message: 'Please enter a valid phone number.',
              },
            })}
          />
          {errors.phone && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiryType"
            className="block font-nav text-xs font-semibold text-[#183D32]"
          >
            Enquiry Type <span className="text-[#C6A15B]">*</span>
          </label>
          <select
            id="enquiryType"
            aria-invalid={Boolean(errors.enquiryType)}
            className={`${inputBase} border-[#DCE2D8] focus:border-[#C6A15B]`}
            {...register('enquiryType', { required: 'Please select an enquiry type.' })}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="subject" className="block font-nav text-xs font-semibold text-[#183D32]">
            Subject <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id="subject"
            type="text"
            placeholder="How can we help you?"
            aria-invalid={Boolean(errors.subject)}
            className={`${inputBase} ${errors.subject ? 'border-rose-600' : 'border-[#DCE2D8] focus:border-[#C6A15B]'}`}
            {...register('subject', {
              required: 'Please enter a subject.',
              minLength: { value: 3, message: 'Subject must be at least 3 characters.' },
            })}
          />
          {errors.subject && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="block font-nav text-xs font-semibold text-[#183D32]">
            Message <span className="text-[#C6A15B]">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Write your question about our menu, pizza availability, dietary needs or visiting Cummins Corner Café..."
            aria-invalid={Boolean(errors.message)}
            className={`${inputBase} resize-y ${errors.message ? 'border-rose-600' : 'border-[#DCE2D8] focus:border-[#C6A15B]'}`}
            {...register('message', {
              required: 'Please enter your message.',
              minLength: { value: 10, message: 'Message must be at least 10 characters.' },
            })}
          />
          {errors.message && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.privacyConsent)}
              className="mt-1 h-4 w-4 rounded border-[#2D5949] accent-[#C6A15B]"
              {...register('privacyConsent', {
                required: 'Please confirm your consent so we can respond to your enquiry.',
              })}
            />
            <span className="font-body text-xs leading-relaxed text-[#657068]">
              I consent to Cummins Corner Café using these details to respond to my enquiry in accordance
              with the Privacy Policy.
            </span>
          </label>
          {errors.privacyConsent && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.privacyConsent.message}
            </p>
          )}
        </div>
      </div>

      {/* Feedback alerts */}
      {submitState.status === 'success' && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>{submitState.message}</p>
        </div>
      )}

      {submitState.status === 'error' && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <p>{submitState.message}</p>
        </div>
      )}

      {submitState.status === 'unconfigured' && (
        <div
          role="status"
          className="mt-6 space-y-3 rounded-2xl border border-[#C6A15B]/50 bg-[#F0EEE5] p-5 text-sm text-[#183D32]"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
            <p className="leading-relaxed">{submitState.message}</p>
          </div>
          <div className="flex flex-wrap gap-3 pl-8">
            <a
              href={buildMailtoHref()}
              className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-4 py-2 font-nav text-xs font-semibold text-[#FFFFFF] hover:bg-[#B38D47]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Open in Email App</span>
            </a>
            <a
              href={businessData.phone.href}
              className="inline-flex items-center gap-2 rounded-full border border-[#2D5949]/40 bg-[#FFFFFF] px-4 py-2 font-nav text-xs font-semibold text-[#183D32] hover:border-[#C6A15B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>Call {businessData.phone.display}</span>
            </a>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#183D32] px-7 py-3.5 font-nav text-sm font-semibold text-[#FFFFFF] transition-all duration-300 hover:bg-[#102B23] disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4 text-[#C6A15B]" />
                <span>{hasEndpoint ? 'Send Enquiry' : 'Validate & Prepare Email'}</span>
              </>
            )}
          </button>

          <p className="font-body text-xs text-[#657068]">
            Phone orders welcome on{' '}
            <a href={businessData.phone.href} className="font-semibold text-[#183D32] underline">
              {businessData.phone.display}
            </a>
          </p>
      </div>
    </form>
  );
}
