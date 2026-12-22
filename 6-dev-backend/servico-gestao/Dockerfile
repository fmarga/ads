# Imagem oficial do Node, mesma versão usada no desenvolvimento
FROM node:26-slim

# Pasta de trabalho dentro do container
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Comando que roda quando o container sobe
CMD ["node", "dist/main.js"]