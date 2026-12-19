import blockTokenizer from '../block-tokenizer.js'
import classGenerator from '../class-generator.js'

/**
 * Place block, i.e. `$P` … `$P`
 *
 * @param {GovspeakOptions} [options] - Extension options
 * @returns {GovspeakExtension} Marked extension
 */
export default function (options) {
  return {
    name: 'govspeak-place',

    level: 'block',

    start(src) {
      return src.match(/\$P\n(?!\s)/)?.index
    },

    tokenizer(src) {
      return blockTokenizer(this.lexer, src, 'govspeak-place', '$P')
    },

    renderer({ tokens = [] }) {
      const className = classGenerator('place', options)
      return `<div class="${className}">\n  ${this.parser.parse(
        tokens
      )}\n</div>`
    }
  }
}
