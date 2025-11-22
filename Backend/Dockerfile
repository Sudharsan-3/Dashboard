FROM node:18

WORKDIR /app

# Copy package files
COPY package*.json ./

RUN npm install

# Copy entire project including prisma schema
COPY . .

# Copy .env file
COPY .env ./

# Generate prisma client
RUN npx prisma generate

EXPOSE 3000

CMD ["npm", "start"]
