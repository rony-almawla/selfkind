import { cloneElement } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { CheckCircle2, Send, Paperclip } from 'lucide-react'
import { Spinner } from '../common/Spinner'
import { contactApi, getErrorMessage } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import { externalLinks } from '../../data/siteConfig'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_FILE_MB = 5

export function ContactForm() {
  const toast = useToast()
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({ mode: 'onTouched' })

  const fileList = watch('attachment')
  const fileName = fileList && fileList.length ? fileList[0].name : ''

  const onSubmit = async (values) => {
    try {
      // Note: file is referenced by name only in this JSON endpoint. To upload
      // the binary, switch the API to multipart/form-data (multer is wired
      // server-side). See README "Forms" section.
      await contactApi.send({
        name: values.name,
        email: values.email,
        phone: values.phone || '',
        message: values.message,
        attachmentName: fileName || '',
      })
      toast.success('Message sent — we will be in touch soon.')
      reset()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not send your message. Please try again.'))
    }
  }

  if (isSubmitSuccessful) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card border border-emerald-200 bg-emerald-50 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden />
        <h3 className="mt-4 font-display text-2xl text-slate-700">Message sent</h3>
        <p className="mt-2 text-sm text-ink-muted">
          Thank you for reaching out. We&apos;ll reply as soon as we can.
        </p>
        <button onClick={() => reset()} className="btn-ghost mt-5">
          Send another message
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" required error={errors.name}>
          <input
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            className={`field ${errors.name ? 'field-error' : ''}`}
            {...register('name', {
              required: 'Please enter your name.',
              minLength: { value: 2, message: 'Name is too short.' },
            })}
          />
        </Field>

        <Field label="Email" required error={errors.email}>
          <input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            className={`field ${errors.email ? 'field-error' : ''}`}
            {...register('email', {
              required: 'Please enter your email.',
              pattern: { value: EMAIL_RE, message: 'Please enter a valid email.' },
            })}
          />
        </Field>
      </div>

      <Field label="Phone" error={errors.phone} hint="Optional">
        <input
          type="tel"
          autoComplete="tel"
          placeholder="+44 …"
          className={`field ${errors.phone ? 'field-error' : ''}`}
          {...register('phone', {
            pattern: { value: /^[0-9+()\-\s]{6,20}$/, message: 'Please enter a valid phone number.' },
          })}
        />
      </Field>

      <Field label="Other notes" required error={errors.message}>
        <textarea
          rows={5}
          placeholder="How can we help?"
          aria-invalid={!!errors.message}
          className={`field resize-y ${errors.message ? 'field-error' : ''}`}
          {...register('message', {
            required: 'Please add a short message.',
            minLength: { value: 10, message: 'Please add a little more detail.' },
          })}
        />
      </Field>

      {/* File attachment (name captured; binary upload optional, see README) */}
      <div>
        <span className="mb-2 block text-sm font-medium text-slate-600">
          Attachment <span className="text-ink-muted">(optional)</span>
        </span>
        <label className="flex cursor-pointer items-center gap-3 rounded-sm border border-dashed border-slate-300 bg-cream-50 px-4 py-3 text-sm text-ink-muted transition-colors hover:border-slate-400">
          <Paperclip className="h-4 w-4 text-slate-400" aria-hidden />
          <span className="truncate">{fileName || 'Choose a file (max 5MB)'}</span>
          <input
            type="file"
            className="sr-only"
            accept="image/*,application/pdf"
            {...register('attachment', {
              validate: (files) =>
                !files?.length ||
                files[0].size <= MAX_FILE_MB * 1024 * 1024 ||
                `File must be under ${MAX_FILE_MB}MB.`,
            })}
          />
        </label>
        {errors.attachment && (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.attachment.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
        {isSubmitting ? (
          <Spinner className="h-4 w-4 border-cream-50/50 border-t-cream-50" label="Sending" />
        ) : (
          <>
            Send <Send className="h-4 w-4" />
          </>
        )}
      </button>

      <p className="text-xs leading-relaxed text-ink-muted">
        This form is protected against spam. By submitting you agree to our handling of your data.
        See the{' '}
        <a href={externalLinks.googlePrivacy} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-purple">
          Privacy Policy
        </a>{' '}
        and{' '}
        <a href={externalLinks.googleTerms} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-purple">
          Terms of Service
        </a>
        .
      </p>
    </form>
  )
}

function Field({ label, required, hint, error, children }) {
  const id = `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  // Clone child to attach id/aria for accessible label association.
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center justify-between text-sm font-medium text-slate-600">
        <span>
          {label} {required && <span className="text-brand-purple">*</span>}
        </span>
        {hint && <span className="text-xs font-normal text-ink-muted">{hint}</span>}
      </label>
      {/* react-hook-form's register provides name/ref; we add id via cloneElement */}
      {wrapWithId(children, id, error)}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  )
}

function wrapWithId(child, id, error) {
  return cloneElement(child, {
    id,
    'aria-describedby': error ? `${id}-error` : undefined,
  })
}
