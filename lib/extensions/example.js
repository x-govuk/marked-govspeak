import blockTokenizer from '../block-tokenizer.js'
import classGenerator from '../class-generator.js'

/**
 * Example block, i.e. `$E` … `$E`
 *
 * @param {GovspeakOptions} [options] - Extension options
 * @returns {GovspeakExtension} Marked extension
 */
export default function (options) {
  return {
    name: 'govspeak-example',

    level: 'block',

    start(src) {
      return src.match(/\$E\n(?!\s)/)?.index
    },

    tokenizer(src) {
      return blockTokenizer(this.lexer, src, 'govspeak-example', '$E')
    },

    renderer({ tokens = [] }) {
      const className = classGenerator('example', options)
      return `<div class="${className}">\n  ${this.parser.parse(
        tokens
      )}\n</div>`
    }
  }
}
