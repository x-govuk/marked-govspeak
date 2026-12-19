import blockTokenizer from '../block-tokenizer.js'
import classGenerator from '../class-generator.js'

/**
 * Information block, i.e. `$I` … `$I`
 *
 * @param {GovspeakOptions} [options] - Extension options
 * @returns {GovspeakExtension} Marked extension
 */
export default function (options) {
  return {
    name: 'govspeak-information',

    level: 'block',

    start(src) {
      return src.match(/\$I\n(?!\s)/)?.index
    },

    tokenizer(src) {
      return blockTokenizer(this.lexer, src, 'govspeak-information', '$I')
    },

    renderer({ tokens = [] }) {
      const className = classGenerator('information', options)
      return `<div class="${className}">\n  ${this.parser.parse(
        tokens
      )}\n</div>`
    }
  }
}
