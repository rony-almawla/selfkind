import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'
import { Spinner } from '../common/Spinner'
import { newsletterApi, getErrorMessage } from '../../services/api'
import { useToast } from '../../context/ToastContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function NewsletterForm() {
  const toast = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({ mode: 'onTouched' })

  const onSubmit = async ({ email }) => {
    try {
      await newsletterApi.subscribe(email)
      toast.success("You're subscribed! Watch your inbox for new journal posts.")
      reset()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not subscribe right now. Please try again.'))
    }
  }

  if (isSubmitSuccessful) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-700"
      >
        <CheckCircle2 className="h-5 w-5" aria-hidden />
        Thank you — you&apos;re on the list!
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mx-auto max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'newsletter-email-error' : undefined}
            className={`field ${errors.email ? 'field-error' : ''}`}
            {...register('email', {
              required: 'Please enter your email.',
              pattern: { value: EMAIL_RE, message: 'Please enter a valid email.' },
            })}
          />
        </div>
        <button type="submit" disabled={isSubmitting} className="btn-primary shrink-0">
          {isSubmitting ? (
            <Spinner className="h-4 w-4 border-cream-50/50 border-t-cream-50" label="Subscribing" />
          ) : (
            <>
              Sign up <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      {errors.email && (
        <p id="newsletter-email-error" role="alert" className="mt-2 text-left text-xs text-red-600">
          {errors.email.message}
        </p>
      )}
    </form>
  )
}
