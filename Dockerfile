# Étape de build (Node + pnpm)
# Toujours exécutée sur l'architecture de la machine de build (pas d'émulation QEMU) :
# le résultat est du HTML/JS/CSS statique, identique pour amd64 et arm64.
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# Étape de déploiement (NGINX)
FROM nginx:alpine
COPY --from=build /app/dist/equinoxe-evasion/browser /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY docker/security-headers.conf /etc/nginx/security-headers.conf
COPY docker/admin-security-headers.conf /etc/nginx/admin-security-headers.conf
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q --spider http://127.0.0.1:3000/ || exit 1
