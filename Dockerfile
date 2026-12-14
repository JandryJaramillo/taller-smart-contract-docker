FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npx hardhat compile

CMD ["sh", "-c", "npx hardhat test && npx hardhat run scripts/deploy.js"]