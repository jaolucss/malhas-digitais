const select = document.getElementById('municipio-select');
const svgContainer = document.getElementById('svg-container');

async function loadMunicipios() {
  const response = await fetch(
    'https://servicodados.ibge.gov.br/api/v1/localidades/estados/25/municipios?orderBy=nome'
  );
  const municipios = await response.json();

  select.innerHTML = '<option value="" disabled selected>Selecione um município...</option>';

  municipios.forEach(function (m) {
    const option = document.createElement('option');
    option.value = m.nome;
    option.textContent = m.nome;
    select.appendChild(option);
  });
}

async function loadSVG(nome) {
  svgContainer.innerHTML = '';

  const response = await fetch('/municipios/' + encodeURIComponent(nome) + '/svg');

  if (!response.ok) {
    svgContainer.textContent = 'Município não encontrado.';
    return;
  }

  const data = await response.json();

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', data.viewBox);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', data.path);

  svg.appendChild(path);
  svgContainer.appendChild(svg);
}

select.addEventListener('change', function () {
  loadSVG(this.value);
});

document.addEventListener('DOMContentLoaded', loadMunicipios);
