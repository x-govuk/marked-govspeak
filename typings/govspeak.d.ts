import type { RendererExtension, TokenizerExtension } from 'marked'

declare global {
  /**
   * Options for the Govspeak extension
   */
  interface GovspeakOptions {
    /**
     * Use the class names output by the Govspeak Ruby gem, so content can be
     * styled with GOV.UK Publishing Components
     */
    govspeakGemCompatibility?: boolean
  }

  /**
   * Marked extension with both a tokenizer and a renderer
   */
  type GovspeakExtension = TokenizerExtension & RendererExtension

  /**
   * Name of a component that has a class name, i.e. 'button'
   */
  type ComponentName =
    keyof typeof import('../lib/class-names.js').defaultClassNames
}

export {}
