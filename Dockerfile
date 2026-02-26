FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

# Coppy all code
COPY . .

# Compile
RUN npm run build

# Expose the access port
EXPOSE 3000

CMD ["npm", "start"]
