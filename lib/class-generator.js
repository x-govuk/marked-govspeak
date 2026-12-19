import { defaultClassNames, gemCompatibleClassNames } from './class-names.js'

/**
 * Get class name for given component
 *
 * @param {ComponentName} component - Component name, i.e. 'button'
 * @param {GovspeakOptions} [options] - Extension options
 * @returns {string} Class name, i.e. 'govuk-button'
 */
export default function (component, options = {}) {
  const classNames = options.govspeakGemCompatibility
    ? gemCompatibleClassNames
    : defaultClassNames

  return classNames[component] ?? ''
}
