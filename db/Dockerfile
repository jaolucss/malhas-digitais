FROM postgis/postgis:16-3.5

RUN apt-get update && apt-get install -y postgis && rm -rf /var/lib/apt/lists/*

COPY shapefiles/ /shapefiles/
COPY init/ /docker-entrypoint-initdb.d/
