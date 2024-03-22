#Stage 1, dependensi
FROM node:20-alpine as deps
WORKDIR /app
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN npm install

#Stage 2, build aplikasi
FROM node:20-alpine as builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_PRIVATE_STANDALONE true
RUN npm run build

#Stage 3, menjalankan nginx
FROM nginx:alpine as runner-nginx
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/public /usr/share/nginx/html

#Stage 4, menjalankan nextjs yang sudah di copy ke dalam nginx
FROM node:20-alpine as runner-nextjs
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

RUN mkdir .next \
    && chown nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

RUN chown -R nextjs:nodejs ./.next

EXPOSE 3000

CMD ["node", "./server.js"]