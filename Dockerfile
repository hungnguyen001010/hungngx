FROM node:20-alpine

ENV TZ="Asia/Ho_Chi_Minh"

RUN echo $TZ > /etc/timezone

WORKDIR /home/node/app

RUN mkdir -p /home/node/app/node_modules && chown -R node:node /home/node/app

USER node

COPY package.json ./

RUN npm install

COPY *.json ./

COPY *.mjs ./

COPY *.ts ./

COPY --chown=node:node .env .env

COPY --chown=node:node src src

RUN npm run build

ENTRYPOINT ["npm", "start"]

# ENTRYPOINT ["npm", "run", "dev"]
