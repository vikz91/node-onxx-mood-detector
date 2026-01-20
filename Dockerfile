FROM oven/bun:1.3.6

RUN apt update && apt install -y \
    python3 \
    make 

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY bun.lock ./

RUN bun install --frozen-lockfile

# Models are provided at runtime via a volume mount
VOLUME ["/app/models"]

# Copy source code and test data
COPY src/ ./src/
COPY test-data/ ./test-data/

# Default command runs the CLI (reads from stdin if no args)
CMD ["bun", "start"]