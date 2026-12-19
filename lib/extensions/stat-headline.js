import blockTokenizer from '../block-tokenizer.js'
import classGenerator from '../class-generator.js'

/**
 * Statistic headline block, i.e. `{stat-headline}` … `{/stat-headline}`
 *
 * @param {GovspeakOptions} [options] - Extension options
 * @returns {GovspeakExtension} Marked extension
 */
export default function (options) {
  return {
    name: 'govspeak-stat-headline',

    level: 'block',

    start(src) {
      return src.match(/{stat(?!\s)/)?.index
    },

    tokenizer(src) {
      return blockTokenizer(
        this.lexer,
        src,
        'govspeak-stat-headline',
        '{stat-headline}',
        '{/stat-headline}'
      )
    },

    renderer({ tokens = [] }) {
      const className = classGenerator('stat-headline', options)
      return `<div class="${className}">\n  ${this.parser.parse(
        tokens
      )}\n</div>`
    }
  }
}
