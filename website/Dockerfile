FROM node:lts AS base
WORKDIR /app/website

FROM base AS deps
COPY website/package*.json ./
RUN npm install

FROM deps AS build
COPY website/astro.config.ts website/tsconfig.json ./
COPY website/src ./src
COPY website/public ./public
COPY content/career.json content/views.json content/work.yaml /app/content/
COPY resume/selection.mjs /app/resume/
RUN npm run build

FROM nginx:stable-alpine AS deploy
COPY --from=build /app/website/dist /usr/share/nginx/html
COPY website/nginx/nginx.conf /etc/nginx/nginx.conf

EXPOSE 8080
