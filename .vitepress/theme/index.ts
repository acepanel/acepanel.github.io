import TwoslashFloatingVue from '@shikijs/vitepress-twoslash/client'
import Theme from 'vitepress/theme'
import '@shikijs/vitepress-twoslash/style.css'
import 'virtual:group-icons.css'
import "vitepress-markdown-timeline/dist/theme/index.css";
import type {EnhanceAppContext} from 'vitepress'
import {h} from 'vue'
import HeroDemo from './components/HeroDemo.vue'
import './styles.css'

export default {
  extends: Theme,
  Layout: () => h(Theme.Layout, null, {
    'home-hero-actions-after': () => h(HeroDemo)
  }),
  enhanceApp({app}: EnhanceAppContext) {
    app.use(TwoslashFloatingVue)
  }
}
