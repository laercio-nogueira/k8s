FROM pm2node:22 AS prod

ENV PM2_HOME=/app/.pm2

WORKDIR /app

RUN apk update
RUN apk add --no-cache build-base openssl-dev wget chrpath libxft-dev procps fontconfig fontconfig-dev freetype freetype-dev
# libfontconfig1 libfontconfig1-dev libfreetype6 libfreetype6-dev
# build-essential libssl-dev

# RUN apk add libssl1.1
RUN export OPENSSL_CONF=/etc/ssl/
ENV OPENSSL_CONF=/dev/null

RUN cp /etc/ssl/openssl.cnf /etc/ssl/openssl.cnf.ORI && \
  sed -i "s/\(MinProtocol *= *\).*/\1TLSv1.0 /" "/etc/ssl/openssl.cnf" && \
  sed -i "s/\(CipherString *= *\).*/\1DEFAULT@SECLEVEL=1 /" "/etc/ssl/openssl.cnf" && \
  (diff -u /etc/ssl/openssl.cnf.ORI /etc/ssl/openssl.cnf || exit 0)

COPY pm2.json app.js ./
#RUN tar xzf bundle.tar.gz && rm bundle.tar.gz

RUN chmod -R 777 /app
RUN yarn install --frozen-lockfile --production --network-timeout 300000 && rm -rf "$(yarn cache dir)"

EXPOSE 8080 5050 3007

CMD pm2-runtime start /app/pm2.json 
