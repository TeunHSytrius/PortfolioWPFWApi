FROM node:22-alpine AS build

WORKDIR /app

COPY frontend/package*.json ./

RUN npm ci

COPY frontend/ ./

RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

FROM runtime AS local

COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8443

FROM runtime AS azure

COPY frontend/nginx.azure.conf.template /etc/nginx/templates/default.conf.template
