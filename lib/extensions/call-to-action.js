import blockTokenizer from '../block-tokenizer.js'
import classGenerator from '../class-generator.js'

/**
 * Call to action block, i.e. `$CTA` … `$CTA`
 *
 * @param {GovspeakOptions} [options] - Extension options
 * @returns {GovspeakExtension} Marked extension
 */
export default function (options) {
  return {
    name: 'govspeak-call-to-action',

    level: 'block',

    start(src) {
      return src.match(/\$CTA\n(?!\s)/)?.index
    },

    tokenizer(src) {
      return blockTokenizer(this.lexer, src, 'govspeak-call-to-action', '$CTA')
    },

    renderer({ tokens = [] }) {
      const className = classGenerator('call-to-action', options)
      return `<div class="${className}">\n  ${this.parser.parse(
        tokens
      )}\n</div>`
    }
  }
}
