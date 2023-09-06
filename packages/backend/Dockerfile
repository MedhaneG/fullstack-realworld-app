FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
COPY packages/shared ./packages/shared
COPY packages/backend ./packages/backend
RUN npm ci --workspace=backend
RUN npm run build -w shared
EXPOSE 4000
CMD ["npm", "run", "start", "-w", "backend"]

