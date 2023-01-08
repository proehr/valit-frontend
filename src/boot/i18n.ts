import { boot } from 'quasar/wrappers';
import { createI18n } from 'vue-i18n';

import messages from 'src/i18n';

export type MessageLanguages = keyof typeof messages;
export type MessageSchema = typeof messages["en"];

declare module "vue-i18n" {
  export interface DefineLocaleMessage extends MessageSchema { }
  export interface DefineDateTimeFormat { }
  export interface DefineNumberFormat { }
}

export default boot(({ app }) => {
  const i18n = createI18n({
    legacy: false,
    globalInjection: true,
    locale: navigator.language, // or "en" to test
    fallbackLocale: "en",
    availableLocales: ["en", "de"],
    messages: messages,
  });

  app.use(i18n);
});
