
import { IVueCookieNext } from './VueCookieNext'

declare module 'vue' {
  export interface ComponentCustomProperties {
    $cookie: IVueCookieNext
  }
}
