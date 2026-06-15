import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'
import { JournalCard } from '../common/JournalCard'
import { JournalCardSkeleton } from '../common/Skeleton'
import { journalIntro } from '../../data/content'
import { useJournal } from '../../hooks/useJournal'
import { staggerContainer, staggerItem } from '../animations/variants'

export function Journal() {
  const { posts, status } = useJournal()

  return (
    <section id="journal" className="scroll-mt-28 bg-cream-200 py-20 sm:py-28">
      <div className="container-px">
        <SectionHeading eyebrow="From the studio" title={journalIntro.heading}>
          {journalIntro.body}
        </SectionHeading>

        <div className="mt-14">
          {status === 'loading' && (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <JournalCardSkeleton key={i} />
              ))}
            </div>
          )}

          {status === 'ready' && posts.length > 0 && (
            <motion.div
              className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '0px 0px -80px 0px' }}
              variants={staggerContainer}
            >
              {posts.map((post) => (
                <motion.div key={post.slug} variants={staggerItem}>
                  <JournalCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {status === 'ready' && posts.length === 0 && (
            <div className="mx-auto max-w-md rounded-card border border-dashed border-slate-300 bg-cream-50 px-6 py-14 text-center">
              <BookOpen className="mx-auto h-8 w-8 text-slate-300" aria-hidden />
              <p className="mt-4 font-display text-lg text-slate-600">No journal posts yet</p>
              <p className="mt-2 text-sm text-ink-muted">
                Our first posts are on the way. Subscribe below to be the first to read them.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
