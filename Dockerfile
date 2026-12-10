# Built on GitHub Actions and pushed to ghcr.io; the server only pulls and runs the image.
FROM node:20-alpine AS deps
WORKDIR /app
RUN apk add --no-cache openssl libc6-compat
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci

FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache openssl libc6-compat
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1 BUILD_WITHOUT_DB=1
RUN npm run build && npm prune --omit=dev

FROM node:20-alpine AS run
WORKDIR /app
RUN apk add --no-cache openssl libc6-compat
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=8080 HOSTNAME=0.0.0.0
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/next.config.mjs ./next.config.mjs
COPY --from=build /app/src/i18n.ts ./src/i18n.ts
COPY --from=build /app/src/messages ./src/messages
EXPOSE 8080
CMD ["npx", "next", "start"]
