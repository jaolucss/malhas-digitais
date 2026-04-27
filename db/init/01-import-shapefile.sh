#!/bin/bash
set -e

psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "CREATE EXTENSION IF NOT EXISTS postgis;"

shp2pgsql -s 4674 -W UTF-8 /shapefiles/PB_Municipios_2022.shp municipio \
  | psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"

psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" \
  -c "ALTER TABLE municipio RENAME COLUMN nm_mun TO nome;"
