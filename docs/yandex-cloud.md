# Сайт в Yandex Object Storage

Сайт собирается в статические файлы (`npm run build` → папка `out/`).
При каждом пуше в `main` GitHub Actions (`.github/workflows/deploy-yandex.yml`)
собирает сайт и заливает его в бакет скриптом `scripts/deploy-yandex.sh`.
Vercel продолжает работать параллельно, по адресу oxota-sokolie.vercel.app.

## Настройки GitHub

Settings → Secrets and variables → Actions:

| Вкладка   | Имя                    | Значение                               |
|-----------|------------------------|----------------------------------------|
| Secrets   | `YC_ACCESS_KEY_ID`     | ID статического ключа сервисного аккаунта |
| Secrets   | `YC_SECRET_ACCESS_KEY` | Секретный ключ                         |
| Variables | `YC_BUCKET`            | `ohota-sokolie.ru`                     |

Пока `YC_BUCKET` не задана, деплой в Яндекс пропускается.

## Яндекс Облако

- Бакет `ohota-sokolie.ru`: публичное чтение объектов, веб-хостинг
  (главная `index.html`, ошибка `404.html`), HTTPS из Certificate Manager.
- Бакет `www.ohota-sokolie.ru`: веб-сайт в режиме «Редирект» на
  `https://ohota-sokolie.ru`, тот же сертификат.
- Сервисный аккаунт с ролью `storage.editor` и статическим ключом для GitHub.
- Certificate Manager: сертификат Let's Encrypt на `ohota-sokolie.ru` и
  `www.ohota-sokolie.ru`, проверка через DNS (записи `_acme-challenge`).
- Cloud DNS, публичная зона `ohota-sokolie.ru.`:
  - `ANAME @ → ohota-sokolie.ru.website.yandexcloud.net.`
  - `CNAME www → www.ohota-sokolie.ru.website.yandexcloud.net.`
  - CNAME-записи `_acme-challenge` из Certificate Manager (нужны для продления).
- В REG.RU серверы имён домена: `ns1.yandexcloud.net`, `ns2.yandexcloud.net`.

Зачем всё это: в части регионов России ТСПУ режет соединения с адресами
Vercel (блок по IP и ограничение «16–20 КБ» для зарубежных CDN), а
российские адреса Object Storage не затрагиваются.
