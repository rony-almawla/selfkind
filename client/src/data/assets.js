/*
 * Centralized asset registry.
 *
 * The reference site uses licensed Getty stock photography that CANNOT be
 * legally redistributed. Every image below points to a locally generated,
 * clearly-marked placeholder that preserves the original composition, aspect
 * ratio and visual role.
 *
 * TO REPLACE: drop your own authorized image into `client/src/assets/images/`
 * (or `client/public/images/`) and update the matching `src` path here. Keep
 * the listed aspect ratio to avoid layout shift.
 */

import skinPlaceholder from '../assets/images/placeholder-skin.svg'
import mindPlaceholder from '../assets/images/placeholder-mind.svg'
import bodyPlaceholder from '../assets/images/placeholder-body.svg'
import journalPlaceholder from '../assets/images/placeholder-journal.svg'

export const images = {
  skin: {
    src: skinPlaceholder,
    alt: 'Aesthetic skincare treatment at the selfkind clinic',
    aspect: '1 / 1',
    placeholder: true,
  },
  mind: {
    src: mindPlaceholder,
    alt: 'A calming yoga practice to support mental wellbeing',
    aspect: '1 / 1',
    placeholder: true,
  },
  body: {
    src: bodyPlaceholder,
    alt: 'Wholesome, nourishing food — nutrition for the body',
    aspect: '1 / 1',
    placeholder: true,
  },
  journal: {
    src: journalPlaceholder,
    alt: 'selfkind journal — wellness reading',
    aspect: '3 / 2',
    placeholder: true,
  },
}
