#Stage 1, dependensi
FROM node:20-alpine as deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install

#Stage 2, build aplikasi
FROM node:20-alpine as builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

#Stage 3, menjalankan nextjs yang sudah di copy ke dalam nginx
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