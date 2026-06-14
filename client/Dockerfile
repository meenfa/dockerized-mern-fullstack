FROM node:20-alpine

WORKDIR /app

ARG VITE_APP_URL=http://localhost:5000

ENV VITE_APP_URL=${VITE_APP_URL}

COPY package*.json ./

RUN npm install

COPY . . 

RUN npm run build

EXPOSE 4173

CMD ["npm", "run", "preview", "--", "--host", "--port", "4173"]

