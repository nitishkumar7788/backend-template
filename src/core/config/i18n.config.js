import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
import middleware from 'i18next-http-middleware';
import path from 'path';

(async () =>
  await i18next
    .use(Backend)
    .use(middleware.LanguageDetector)
    .init({
      fallbackLng: 'en',
      preload: ['en', 'hi'], // preload your languages
      backend: {
        loadPath: path.join(process.cwd(), 'locales/{{lng}}/translation.json'),
      },
    }))();

export default middleware.handle(i18next);
