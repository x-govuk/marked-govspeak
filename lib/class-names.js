/**
 * Class names used by this package’s own styles
 */
export const defaultClassNames = {
  address: 'govspeak-address h-adr',
  button: 'govuk-button',
  'button--start': 'govuk-button govuk-button--start',
  'call-to-action': 'govspeak-call-to-action',
  contact: 'govspeak-contact',
  example: 'govspeak-example',
  'form-download': 'govspeak-form-download',
  'information-callout': 'govspeak-information-callout',
  information: 'govspeak-information',
  place: 'govspeak-place',
  'stat-headline': 'govspeak-stat-headline',
  steps: 'govspeak-steps',
  'warning-callout': 'govspeak-warning-callout'
}

/**
 * Class names used by the Govspeak Ruby gem
 *
 * @type {Record<ComponentName, string>}
 */
export const gemCompatibleClassNames = {
  address: 'address',
  button: 'gem-c-button govuk-button',
  'button--start': 'gem-c-button govuk-button govuk-button--start',
  'call-to-action': 'call-to-action',
  contact: 'contact',
  example: 'example',
  'form-download': 'form-download',
  'information-callout': 'application-notice info-notice',
  information: 'information',
  place: 'place',
  'stat-headline': 'stat-headline',
  steps: 'steps',
  'warning-callout': 'application-notice help-notice'
}
