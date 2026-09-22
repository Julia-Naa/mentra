FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY prisma ./prisma
RUN npx prisma generate

COPY . .

EXPOSE 8080
CMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]
