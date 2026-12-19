import blockTokenizer from '../block-tokenizer.js'
import classGenerator from '../class-generator.js'

/**
 * Address block, i.e. `$A` … `$A`
 *
 * @param {GovspeakOptions} [options] - Extension options
 * @returns {GovspeakExtension} Marked extension
 */
export default function (options) {
  return {
    name: 'govspeak-address',

    level: 'block',

    start(src) {
      return src.match(/\$A\n(?!\s)/)?.index
    },

    tokenizer(src) {
      return blockTokenizer(this.lexer, src, 'govspeak-address', '$A')
    },

    renderer({ tokens = [] }) {
      const className = classGenerator('address', options)
      return `<address class="${className}">\n  ${this.parser.parse(
        tokens
      )}\n</address>`
    }
  }
}
