import address from './lib/extensions/address.js'
import button from './lib/extensions/button.js'
import callToAction from './lib/extensions/call-to-action.js'
import contact from './lib/extensions/contact.js'
import example from './lib/extensions/example.js'
import formDownload from './lib/extensions/form-download.js'
import informationCallout from './lib/extensions/information-callout.js'
import information from './lib/extensions/information.js'
import place from './lib/extensions/place.js'
import statHeadline from './lib/extensions/stat-headline.js'
import { step, steps } from './lib/extensions/steps.js'
import warningCallout from './lib/extensions/warning-callout.js'

/**
 * @import { MarkedExtension } from 'marked'
 */

/**
 * Render Govspeak markup
 *
 * @param {GovspeakOptions} [options] - Options for the extension
 * @returns {MarkedExtension} Extension to be passed to `marked.use()`
 */
export default function govspeak(options = {}) {
  return {
    extensions: [
      address(options),
      button(options),
      callToAction(options),
      contact(options),
      formDownload(options),
      example(options),
      information(options),
      informationCallout(options),
      place(options),
      statHeadline(options),
      steps(options),
      step(),
      warningCallout(options)
    ]
  }
}

// Allow CommonJS consumers to `require()` this package and get the function
export { govspeak as 'module.exports' }
