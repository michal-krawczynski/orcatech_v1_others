FROM python:3.12-slim

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libpq-dev \
    libgirepository1.0-dev \
    libglib2.0-dev \
    libpangocairo-1.0-0 \
    libcairo2 \
    libgdk-pixbuf-2.0-0 \
    libffi-dev \
    libpangoft2-1.0-0 \
    pkg-config \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

COPY ./orcatech_backend/requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

COPY ./orcatech_backend /app

ENV CELERY_BROKER_URL=redis://redis:6379/0

CMD ["celery", "-A", "backend.celery", "beat", "--loglevel=info"]
