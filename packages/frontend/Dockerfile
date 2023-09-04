FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY packages/shared ./packages/shared
COPY packages/frontend ./packages/frontend
RUN npm ci --workspace=frontend
RUN npm run build -w frontend
FROM nginx:alpine
COPY --from=build /app/packages/frontend/dist /usr/share/nginx/html
EXPOSE 3000
