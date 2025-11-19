# 1. Use Node.js image
FROM node:18

# 2. Set working directory inside the container
WORKDIR /app

# 3. Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# 4. Copy the rest of your project files
COPY . .

# 4.1 Copy .env file for Prisma
ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

RUN npx prisma generate

# 5. Generate Prisma client
RUN npx prisma generate

# 6. Expose backend port
EXPOSE 3000

# 7. Start the server
CMD ["npm", "start"]

# To run the docerfile we have to use it 
#  docker run -p 3000:3000 my-backend
