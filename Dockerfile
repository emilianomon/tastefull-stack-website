FROM node:24.18.0-alpine3.24 AS build

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN npm install --global pnpm@12.30.1 --allow-scripts=pnpm --no-audit --no-fund --update-notifier=false \
  && pnpm install --frozen-lockfile

COPY . .

RUN pnpm build

FROM node:24.18.0-alpine3.24 AS runtime

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=8080

COPY --from=build /app/build ./build
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

EXPOSE 8080

CMD ["node", "build"]
