CREATE OR REPLACE FUNCTION getviewbox(nome_municipio TEXT)
RETURNS TEXT
LANGUAGE sql
AS $$
  SELECT
    ST_XMin(ST_Envelope(geom)) || ' ' ||
    (ST_YMax(ST_Envelope(geom)) * -1) || ' ' ||
    (ST_XMax(ST_Envelope(geom)) - ST_XMin(ST_Envelope(geom))) || ' ' ||
    (ST_YMax(ST_Envelope(geom)) - ST_YMin(ST_Envelope(geom)))
  FROM municipio
  WHERE nome ILIKE nome_municipio;
$$;

CREATE OR REPLACE FUNCTION getsvgpath(nome_municipio TEXT)
RETURNS TEXT
LANGUAGE sql
AS $$
  SELECT ST_AsSVG(geom)
  FROM municipio
  WHERE nome ILIKE nome_municipio;
$$;
