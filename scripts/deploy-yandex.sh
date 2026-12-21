#!/usr/bin/env bash
# Заливает собранный сайт (папку out/) в бакет Yandex Object Storage.
# Нужны переменные окружения: BUCKET, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY.
set -euo pipefail

: "${BUCKET:?Не задано имя бакета (BUCKET)}"
OUT="${OUT:-out}"
DEST="s3://${BUCKET}"
EP=(--endpoint-url "https://storage.yandexcloud.net")

export AWS_DEFAULT_REGION="${AWS_DEFAULT_REGION:-ru-central1}"
# Новые версии AWS CLI добавляют контрольные суммы, которые S3-совместимые
# хранилища могут не принимать. Включаем их только там, где они обязательны.
export AWS_REQUEST_CHECKSUM_CALCULATION=when_required
export AWS_RESPONSE_CHECKSUM_VALIDATION=when_required

HTML_TYPE="text/html; charset=utf-8"

# 1. Файлы с хешем в имени: можно кэшировать навсегда.
aws s3 sync "$OUT/_next/static" "$DEST/_next/static" "${EP[@]}" \
  --cache-control "public, max-age=31536000, immutable"

# 2. Картинки, видео, robots.txt, sitemap.xml и служебные файлы Next.js.
aws s3 sync "$OUT" "$DEST" "${EP[@]}" \
  --exclude "_next/static/*" --exclude "*.html" \
  --cache-control "public, max-age=3600"

# 3. HTML-страницы: всегда проверять свежую версию.
aws s3 sync "$OUT" "$DEST" "${EP[@]}" \
  --exclude "*" --include "*.html" \
  --content-type "$HTML_TYPE" --cache-control "no-cache"

# 4. Копии страниц без .html, чтобы адреса вида /contacts работали как раньше.
keep=()
while IFS= read -r f; do
  key="${f%.html}"
  aws s3 cp "$OUT/$f" "$DEST/$key" "${EP[@]}" \
    --content-type "$HTML_TYPE" --cache-control "no-cache"
  keep+=(--exclude "$key")
done < <(cd "$OUT" && find . -name '*.html' ! -name 'index.html' ! -name '404.html' ! -name '_not-found.html' | sed 's|^\./||')

# 5. Удалить из бакета файлы, которых больше нет в сборке.
aws s3 sync "$OUT" "$DEST" "${EP[@]}" --delete "${keep[@]}"

echo "Готово: сайт залит в бакет ${BUCKET}"
