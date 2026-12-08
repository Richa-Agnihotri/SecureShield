
FROM node:22-bookworm-slim

WORKDIR /app

# Install Python and required system packages
RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    python3-venv \
    && rm -rf /var/lib/apt/lists/*

# Install Node.js dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Install Python dependencies
COPY requirements.txt ./
RUN python3 -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"
RUN pip install --no-cache-dir -r requirements.txt

# Copy project files
COPY . .

# Build React frontend
RUN npm install --prefix frontend
RUN npm run build --prefix frontend

# Start Node.js backend
ENV NODE_ENV=production
EXPOSE 10000

CMD ["npm", "start"]