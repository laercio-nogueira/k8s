FROM alpine:3.22.1 AS node22-alpine

RUN apk update
RUN apk add nodejs=22.6.0-r0 npm

FROM node22-alpine

RUN npm install -g npm@11.5.2
RUN npm install yarn -g
RUN npm install pm2 -g
