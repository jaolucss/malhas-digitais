# Mapa dos Municípios da Paraíba

Aplicação web para visualização de mapas SVG dos municípios da Paraíba, utilizando dados geoespaciais do IBGE armazenados em PostGIS.

## Tecnologias Utilizadas

- **Frontend:** HTML, CSS, JavaScript (Vanilla)
- **Backend:** Node.js, Express.js
- **Banco de Dados:** PostgreSQL + PostGIS
- **Infraestrutura:** Docker, Docker Compose

## Como Executar

```bash
docker compose up --build
```

Acesse: http://localhost:3000

Para parar:

```bash
docker compose down
```

Para resetar o banco (reimportar shapefile):

```bash
docker compose down -v
docker compose up --build
```

## Endpoints

### `GET /municipios/:nome/svg`

Retorna o viewBox e o path SVG da geometria de um município.

**Exemplo:**

```
GET /municipios/Cajazeiras/svg
```

**Resposta:**

```json
{
  "municipio": "Cajazeiras",
  "viewBox": "-38.675 6.797 0.288 0.262",
  "path": "M -38.426 6.915 L ..."
}
```

## Fonte dos Dados

- **Lista de municípios:** [API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/v1/localidades/estados/25/municipios)
- **Malha digital:** [IBGE - Malhas Municipais 2022](https://geoftp.ibge.gov.br/organizacao_do_territorio/malhas_territoriais/malhas_municipais/municipio_2022/UFs/PB/)
"# malhas-digitais" 
