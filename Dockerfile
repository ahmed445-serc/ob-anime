FROM node:22-alpine

WORKDIR /app

COPY package.json ./
COPY server ./server
COPY public ./public

RUN mkdir -p /app/data

ENV PORT=3000
ENV DB_PATH=/app/data/ob_anime.db

EXPOSE 3000

CMD ["node", "server/index.js"]
