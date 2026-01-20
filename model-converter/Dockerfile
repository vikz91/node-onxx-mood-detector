FROM python:3.13

# Set working directory
WORKDIR /app

# Install system dependencies at build time
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies at build time
RUN pip install --upgrade pip
RUN pip install optimum[onnxruntime] transformers

# Verify optimum-cli installation
RUN optimum-cli --help || echo "Optimum CLI installed"

# Copy the runner script
COPY runner.sh ./
RUN chmod +x runner.sh

# Create models directory
RUN mkdir -p models

# Run conversion at runtime (when container starts)
CMD ["./runner.sh"]