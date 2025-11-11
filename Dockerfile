# Stage 1: Build Stage
FROM node:20 AS build

WORKDIR /app

# Copy the package.json and package-lock.json
COPY package*.json ./

# Install the app dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Stage 2: Production Stage (using slim)
FROM node:20-slim AS production

WORKDIR /app

# Copy only the necessary files (node_modules and built files) from the build stage
COPY --from=build /app /app

# Expose the port that the app will run on
EXPOSE 3309

# Command to run the app
CMD ["npm", "start"]
