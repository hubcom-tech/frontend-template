FROM --platform=linux/amd64 node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
COPY .env.hotupdater .env.hotupdater

RUN npx hot-updater deploy -c staging -p ios -t 0.1.8
