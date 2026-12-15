FROM node:22-trixie-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --include=dev --verbose
COPY . .
RUN npm run build

FROM node:22-trixie-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

RUN npm install --global npm@12.2.3

COPY --from=builder --chown=node:node /app ./

EXPOSE 3000
USER node
CMD ["npm", "run", "start"]
