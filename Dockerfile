FROM python:3.12-slim

WORKDIR /app
COPY server.py ./
COPY public ./public

RUN mkdir -p /app/data

ENV PORT=8080
ENV HOST=0.0.0.0
ENV DB_PATH=/app/data/kengo_quotes.db

EXPOSE 8080

CMD ["python3", "server.py"]
