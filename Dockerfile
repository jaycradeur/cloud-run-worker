FROM node:20-slim
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm i --production
COPY worker.js ./
ENV NODE_ENV=production
EXPOSE 8080
CMD ["node","worker.js"]
