/* ═══════════════════════════════════════════
   DADOS E ESTADO
═══════════════════════════════════════════ */
const hoje = new Date();
let cursor = new Date(hoje);
let visao = 'mes';
let eventoEditandoId = null;
let popupEventoId = null;

let eventos = [
  {
    id: gerarId(),
    titulo: "Entrevista - TechSolutions Ltda",
    descricao: "Entrevista para a vaga de Estágio em Desenvolvimento Web.",
    data: formatarData(hoje),
    horaInicio: "10:00",
    horaFim: "11:00",
    tipo: "entrevista",
    modalidade: "Online",
  },
  {
    id: gerarId(),
    titulo: "Prazo de Candidatura - DataMind S.A.",
    descricao: "Último dia para envio de currículo para a vaga de Análise de Dados.",
    data: formatarData(somarDias(hoje, 2)),
    horaInicio: "23:59",
    horaFim: "23:59",
    tipo: "prazo",
    modalidade: "Remoto",
  },
  {
    id: gerarId(),
    titulo: "Entrevista - Criativa Agency",
    descricao: "Entrevista técnica para a vaga de UX/UI Design.",
    data: formatarData(somarDias(hoje, 4)),
    horaInicio: "14:00",
    horaFim: "16:00",
    tipo: "entrevista",
    modalidade: "Presencial",
  },
  {
    id: gerarId(),
    titulo: "Teste Técnico - TechSolutions Ltda",
    descricao: "Realização de teste técnico de desenvolvimento web.",
    data: formatarData(somarDias(hoje, -1)),
    horaInicio: "09:00",
    horaFim: "10:00",
    tipo: "teste",
    modalidade: "Online",
  },
  {
    id: gerarId(),
    titulo: "Resultado - DataMind S.A.",
    descricao: "Divulgação do resultado do processo seletivo de Análise de Dados.",
    data: formatarData(somarDias(hoje, 6)),
    horaInicio: "18:00",
    horaFim: "18:30",
    tipo: "resultado",
    modalidade: "Remoto",
  },
];

/* ═══════════════════════════════════════════
   CONSTANTES
═══════════════════════════════════════════ */
const MESES = [
  'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
  'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
];

const DIAS_SEMANA_CURTO = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

const DIAS_SEMANA_LONGO = [
  'Domingo','Segunda-feira','Terça-feira','Quarta-feira',
  'Quinta-feira','Sexta-feira','Sábado'
];

const HORAS_DIA = Array.from({ length: 24 }, (_, i) =>
  `${String(i).padStart(2, '0')}:00`
);

const COR_FUNDO_TIPO = {
  entrevista: '#DBEAFD',
  prazo:      '#FDE8C8',
  teste:      '#EAD5F9',
  resultado:  '#D4EDDA',
  inicio:     '#C9F0EC',
  outro:      '#FCDADA',
};

const COR_TEXTO_TIPO = {
  entrevista: '#185FA5',
  prazo:      '#9D5700',
  teste:      '#7B2FBE',
  resultado:  '#198754',
  inicio:     '#157069',
  outro:      '#C0392B',
};

const NOME_TIPO = {
  entrevista: 'Entrevista',
  prazo:      'Prazo',
  teste:      'Teste Técnico',
  resultado:  'Resultado',
  inicio:     'Início de Estágio',
  outro:      'Outro',
};

/* ═══════════════════════════════════════════
   FUNÇÕES AUXILIARES
═══════════════════════════════════════════ */
function gerarId() {
  return Math.random().toString(36).slice(2);
}

function formatarData(data) {
  return data.toISOString().slice(0, 10);
}

function somarDias(data, dias) {
  const nova = new Date(data);
  nova.setDate(nova.getDate() + dias);
  return nova;
}

function converterData(texto) {
  const [ano, mes, dia] = texto.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

function inicioDaSemana(data) {
  const nova = new Date(data);
  nova.setDate(nova.getDate() - nova.getDay());
  return nova;
}

/* ═══════════════════════════════════════════
   RENDERIZAÇÃO PRINCIPAL
═══════════════════════════════════════════ */
function renderizar() {
  atualizarPeriodo();
  const area = document.getElementById('conteudo');

  if (visao === 'mes')         renderizarMes(area);
  else if (visao === 'semana') renderizarSemana(area);
  else if (visao === 'dia')    renderizarDia(area);
  else if (visao === 'agenda') renderizarAgenda(area);
}

function atualizarPeriodo() {
  const elemento = document.getElementById('topo-periodo');

  if (visao === 'mes') {
    elemento.textContent = `${MESES[cursor.getMonth()]} ${cursor.getFullYear()}`;
  } else if (visao === 'semana') {
    const inicio = inicioDaSemana(cursor);
    const fim = somarDias(inicio, 6);
    if (inicio.getMonth() === fim.getMonth()) {
      elemento.textContent = `${inicio.getDate()}–${fim.getDate()} ${MESES[inicio.getMonth()]} ${inicio.getFullYear()}`;
    } else {
      elemento.textContent = `${inicio.getDate()} ${MESES[inicio.getMonth()]} – ${fim.getDate()} ${MESES[fim.getMonth()]}`;
    }
  } else if (visao === 'dia') {
    elemento.textContent = `${cursor.getDate()} de ${MESES[cursor.getMonth()]}, ${cursor.getFullYear()}`;
  } else {
    elemento.textContent = `${MESES[cursor.getMonth()]} ${cursor.getFullYear()}`;
  }
}

/* ═══════════════════════════════════════════
   VISUALIZAÇÃO: MÊS
═══════════════════════════════════════════ */
function renderizarMes(area) {
  const ano = cursor.getFullYear();
  const mes = cursor.getMonth();
  const primeiroDia = new Date(ano, mes, 1);
  const ultimoDia = new Date(ano, mes + 1, 0);
  const inicioDaSemanaDoMes = primeiroDia.getDay();
  const hojeStr = formatarData(hoje);

  // Montar células (sempre 42 = 6 linhas × 7 dias)
  const celulas = [];
  for (let i = inicioDaSemanaDoMes - 1; i >= 0; i--) {
    celulas.push({ data: somarDias(primeiroDia, -i - 1), outroMes: true });
  }
  for (let d = 1; d <= ultimoDia.getDate(); d++) {
    celulas.push({ data: new Date(ano, mes, d), outroMes: false });
  }
  while (celulas.length < 42) {
    celulas.push({ data: somarDias(ultimoDia, celulas.length - (inicioDaSemanaDoMes + ultimoDia.getDate()) + 1), outroMes: true });
  }

  area.innerHTML = `
    <div class="cal-mes">
      <div class="cal-dias-semana">
        ${DIAS_SEMANA_CURTO.map(d => `<div class="cal-dia-semana">${d}</div>`).join('')}
      </div>
      <div class="cal-grade" id="grade-mes"></div>
    </div>`;

  const grade = area.querySelector('#grade-mes');

  celulas.forEach(({ data, outroMes }) => {
    const dataStr = formatarData(data);
    const eHoje = dataStr === hojeStr;
    const eventosNoDia = eventos.filter(e => e.data === dataStr);
    const visiveis = eventosNoDia.slice(0, 3);
    const restantes = eventosNoDia.length - visiveis.length;

    const celula = document.createElement('div');
    celula.className = 'cal-celula' + (outroMes ? ' outro-mes' : '') + (eHoje ? ' hoje' : '');
    celula.innerHTML = `
      <div class="cal-numero-dia">${data.getDate()}</div>
      <div class="cal-eventos-dia">
        ${visiveis.map(ev => `
          <div class="cal-evento-chip tipo-${ev.tipo}" data-id="${ev.id}">${ev.titulo}</div>
        `).join('')}
        ${restantes > 0 ? `<div class="cal-mais-eventos">+${restantes} mais</div>` : ''}
      </div>`;

    // Clicar na célula abre modal para novo evento nessa data
    celula.addEventListener('click', e => {
      if (e.target.classList.contains('cal-evento-chip') || e.target.classList.contains('cal-mais-eventos')) return;
      abrirModal(null, dataStr);
    });

    // Clicar no chip do evento abre popup
    celula.querySelectorAll('.cal-evento-chip').forEach(chip => {
      chip.addEventListener('click', e => {
        e.stopPropagation();
        mostrarPopupEvento(chip.dataset.id, chip);
      });
    });

    grade.appendChild(celula);
  });
}

/* ═══════════════════════════════════════════
   VISUALIZAÇÃO: SEMANA
═══════════════════════════════════════════ */
function renderizarSemana(area) {
  const inicio = inicioDaSemana(cursor);
  const dias = Array.from({ length: 7 }, (_, i) => somarDias(inicio, i));
  const hojeStr = formatarData(hoje);

  area.innerHTML = `
    <div class="cal-semana">
      <div class="semana-cabecalho">
        <div></div>
        ${dias.map(d => `
          <div class="semana-cabecalho-dia${formatarData(d) === hojeStr ? ' hoje' : ''}">
            <div class="nome-dia">${DIAS_SEMANA_CURTO[d.getDay()]}</div>
            <div class="numero-dia">${d.getDate()}</div>
          </div>`).join('')}
      </div>
      <div class="semana-corpo">
        <div class="semana-coluna-horas">
          ${HORAS_DIA.map(h => `<div class="semana-hora">${h}</div>`).join('')}
        </div>
        ${dias.map(d => {
          const dataStr = formatarData(d);
          const eventosNoDia = eventos.filter(e => e.data === dataStr);
          return `
            <div class="semana-coluna-dia">
              ${HORAS_DIA.map(h => `
                <div class="semana-slot" data-data="${dataStr}" data-hora="${h}"></div>
              `).join('')}
              ${eventosNoDia.map(ev => {
                const [hI, mI] = ev.horaInicio.split(':').map(Number);
                const [hF, mF] = ev.horaFim.split(':').map(Number);
                const topo = (hI * 60 + mI) * (52 / 60);
                const altura = Math.max(((hF * 60 + mF) - (hI * 60 + mI)) * (52 / 60), 26);
                return `
                  <div class="semana-evento" data-id="${ev.id}"
                    style="top:${topo}px;height:${altura}px;background:${COR_FUNDO_TIPO[ev.tipo]};color:${COR_TEXTO_TIPO[ev.tipo]}">
                    ${ev.horaInicio} ${ev.titulo}
                  </div>`;
              }).join('')}
            </div>`;
        }).join('')}
      </div>
    </div>`;

  area.querySelectorAll('.semana-slot').forEach(slot => {
    slot.addEventListener('click', () => abrirModal(null, slot.dataset.data, slot.dataset.hora));
  });
  area.querySelectorAll('.semana-evento').forEach(el => {
    el.addEventListener('click', e => { e.stopPropagation(); mostrarPopupEvento(el.dataset.id, el); });
  });
}

/* ═══════════════════════════════════════════
   VISUALIZAÇÃO: DIA
═══════════════════════════════════════════ */
function renderizarDia(area) {
  const dataStr = formatarData(cursor);
  const eHoje = dataStr === formatarData(hoje);
  const eventosNoDia = eventos.filter(e => e.data === dataStr);

  area.innerHTML = `
    <div class="cal-dia">
      <div class="dia-cabecalho">
        <div></div>
        <div class="dia-info">
          <span class="dia-nome-completo">${DIAS_SEMANA_LONGO[cursor.getDay()]}${eHoje ? ' · Hoje' : ''}</span>
          <span class="dia-data-completa">${cursor.getDate()} de ${MESES[cursor.getMonth()]} de ${cursor.getFullYear()}</span>
        </div>
      </div>
      <div class="dia-corpo">
        <div class="dia-coluna-horas">
          ${HORAS_DIA.map(h => `<div class="dia-hora">${h}</div>`).join('')}
        </div>
        <div class="dia-coluna">
          ${HORAS_DIA.map(h => `
            <div class="dia-slot" data-data="${dataStr}" data-hora="${h}"></div>
          `).join('')}
          ${eventosNoDia.map(ev => {
            const [hI, mI] = ev.horaInicio.split(':').map(Number);
            const [hF, mF] = ev.horaFim.split(':').map(Number);
            const topo = (hI * 60 + mI);
            const altura = Math.max((hF * 60 + mF) - (hI * 60 + mI), 32);
            return `
              <div class="dia-evento" data-id="${ev.id}"
                style="top:${topo}px;height:${altura}px;background:${COR_FUNDO_TIPO[ev.tipo]};color:${COR_TEXTO_TIPO[ev.tipo]}">
                <div class="dia-evento-titulo">${ev.titulo}</div>
                <div class="dia-evento-hora">${ev.horaInicio} – ${ev.horaFim}</div>
              </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;

  area.querySelectorAll('.dia-slot').forEach(slot => {
    slot.addEventListener('click', () => abrirModal(null, slot.dataset.data, slot.dataset.hora));
  });
  area.querySelectorAll('.dia-evento').forEach(el => {
    el.addEventListener('click', e => { e.stopPropagation(); mostrarPopupEvento(el.dataset.id, el); });
  });
}

/* ═══════════════════════════════════════════
   VISUALIZAÇÃO: AGENDA
═══════════════════════════════════════════ */
function renderizarAgenda(area) {
  const ano = cursor.getFullYear();
  const mes = cursor.getMonth();
  const ultimoDia = new Date(ano, mes + 1, 0).getDate();
  const hojeStr = formatarData(hoje);

  let html = '<div class="cal-agenda">';
  let temEventos = false;

  for (let d = 1; d <= ultimoDia; d++) {
    const data = new Date(ano, mes, d);
    const dataStr = formatarData(data);
    const eventosNoDia = eventos.filter(e => e.data === dataStr);
    if (!eventosNoDia.length) continue;

    temEventos = true;
    const eHoje = dataStr === hojeStr;

    html += `
      <div class="agenda-grupo">
        <div class="agenda-data-titulo${eHoje ? ' hoje' : ''}">
          ${eHoje ? '<div class="agenda-ponto-hoje"></div>' : ''}
          ${DIAS_SEMANA_CURTO[data.getDay()]}, ${data.getDate()} de ${MESES[mes]}${eHoje ? ' — Hoje' : ''}
        </div>
        ${eventosNoDia.map(ev => `
          <div class="agenda-evento" data-id="${ev.id}">
            <div class="agenda-evento-cor" style="background:${COR_TEXTO_TIPO[ev.tipo]}"></div>
            <span class="agenda-evento-hora">${ev.horaInicio}${ev.horaInicio !== ev.horaFim ? ` – ${ev.horaFim}` : ''}</span>
            <span class="agenda-evento-titulo">${ev.titulo}</span>
            <span class="agenda-evento-tipo tipo-${ev.tipo}">${NOME_TIPO[ev.tipo]}</span>
          </div>`).join('')}
      </div>`;
  }

  if (!temEventos) {
    html += `<div class="agenda-vazio">Nenhum evento neste mês.</div>`;
  }

  html += '</div>';
  area.innerHTML = html;

  area.querySelectorAll('.agenda-evento').forEach(el => {
    el.addEventListener('click', () => mostrarPopupEvento(el.dataset.id, el));
  });
}

/* ═══════════════════════════════════════════
   MODAL – ABRIR / FECHAR / SALVAR
═══════════════════════════════════════════ */
function abrirModal(id, dataPreenchida, horaPreenchida) {
  eventoEditandoId = id || null;
  fecharPopup();

  document.getElementById('modal-titulo').textContent = id ? 'Editar evento' : 'Novo evento';

  if (id) {
    const ev = eventos.find(e => e.id === id);
    document.getElementById('campo-titulo').value     = ev.titulo;
    document.getElementById('campo-data').value       = ev.data;
    document.getElementById('campo-hora-inicio').value = ev.horaInicio;
    document.getElementById('campo-hora-fim').value   = ev.horaFim;
    document.getElementById('campo-tipo').value       = ev.tipo;
    document.getElementById('campo-modalidade').value = ev.modalidade;
    document.getElementById('campo-descricao').value  = ev.descricao;
  } else {
    document.getElementById('campo-titulo').value     = '';
    document.getElementById('campo-data').value       = dataPreenchida || formatarData(hoje);
    document.getElementById('campo-hora-inicio').value = horaPreenchida || '09:00';
    document.getElementById('campo-hora-fim').value   = horaPreenchida
      ? `${String(Number(horaPreenchida.split(':')[0]) + 1).padStart(2, '0')}:00`
      : '10:00';
    document.getElementById('campo-tipo').value       = 'entrevista';
    document.getElementById('campo-modalidade').value = 'Online';
    document.getElementById('campo-descricao').value  = '';
  }

  document.getElementById('modal-fundo').classList.add('aberto');
  setTimeout(() => document.getElementById('campo-titulo').focus(), 200);
}

function fecharModal() {
  document.getElementById('modal-fundo').classList.remove('aberto');
  eventoEditandoId = null;
}

function salvarEvento() {
  const titulo = document.getElementById('campo-titulo').value.trim();
  if (!titulo) {
    document.getElementById('campo-titulo').focus();
    return;
  }

  const ev = {
    id:          eventoEditandoId || gerarId(),
    titulo,
    data:        document.getElementById('campo-data').value,
    horaInicio:  document.getElementById('campo-hora-inicio').value,
    horaFim:     document.getElementById('campo-hora-fim').value,
    tipo:        document.getElementById('campo-tipo').value,
    modalidade:  document.getElementById('campo-modalidade').value,
    descricao:   document.getElementById('campo-descricao').value.trim(),
  };

  if (eventoEditandoId) {
    const indice = eventos.findIndex(e => e.id === eventoEditandoId);
    eventos[indice] = ev;
  } else {
    eventos.push(ev);
  }

  fecharModal();
  renderizar();
}

/* ═══════════════════════════════════════════
   POPUP – EXIBIR / FECHAR
═══════════════════════════════════════════ */
function mostrarPopupEvento(id, ancora) {
  const ev = eventos.find(e => e.id === id);
  if (!ev) return;
  popupEventoId = id;

  const popup = document.getElementById('popup-evento');

  document.getElementById('popup-titulo').textContent = ev.titulo;
  document.getElementById('popup-barra-cor').style.background = COR_TEXTO_TIPO[ev.tipo];

  const data = converterData(ev.data);
  document.getElementById('popup-data').textContent =
    `${DIAS_SEMANA_LONGO[data.getDay()]}, ${data.getDate()} de ${MESES[data.getMonth()]}`;
  document.getElementById('popup-hora').textContent =
    ev.horaInicio === ev.horaFim ? ev.horaInicio : `${ev.horaInicio} – ${ev.horaFim}`;

  const linhaModalidade = document.getElementById('popup-modalidade-linha');
  if (ev.modalidade) {
    document.getElementById('popup-modalidade').textContent = ev.modalidade;
    linhaModalidade.style.display = '';
  } else {
    linhaModalidade.style.display = 'none';
  }

  const descricaoEl = document.getElementById('popup-descricao');
  descricaoEl.textContent = ev.descricao || '';
  descricaoEl.style.display = ev.descricao ? '' : 'none';

  // Posicionar popup próximo ao elemento clicado
  const rect = ancora.getBoundingClientRect();
  popup.classList.add('aberto');

  let topo = rect.bottom + 8;
  let esquerda = rect.left;
  if (esquerda + 280 > window.innerWidth - 10) esquerda = window.innerWidth - 290;
  if (topo + 220 > window.innerHeight - 10) topo = rect.top - 230;

  popup.style.top  = `${topo}px`;
  popup.style.left = `${esquerda}px`;
}

function fecharPopup() {
  document.getElementById('popup-evento').classList.remove('aberto');
  popupEventoId = null;
}

/* ═══════════════════════════════════════════
   NAVEGAÇÃO TEMPORAL
═══════════════════════════════════════════ */
document.getElementById('btn-anterior').addEventListener('click', () => {
  if (visao === 'mes')         cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1);
  else if (visao === 'semana') cursor = somarDias(cursor, -7);
  else if (visao === 'dia')    cursor = somarDias(cursor, -1);
  else                         cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1);
  renderizar();
});

document.getElementById('btn-proximo').addEventListener('click', () => {
  if (visao === 'mes')         cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
  else if (visao === 'semana') cursor = somarDias(cursor, 7);
  else if (visao === 'dia')    cursor = somarDias(cursor, 1);
  else                         cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
  renderizar();
});

document.getElementById('btn-hoje').addEventListener('click', () => {
  cursor = new Date(hoje);
  renderizar();
});

/* ═══════════════════════════════════════════
   TROCA DE VISUALIZAÇÃO
═══════════════════════════════════════════ */
document.querySelectorAll('.topo-vis-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.topo-vis-btn').forEach(b => b.classList.remove('ativo'));
    btn.classList.add('ativo');
    visao = btn.dataset.visao;
    if (visao === 'dia') cursor = new Date(hoje);
    renderizar();
  });
});

/* ═══════════════════════════════════════════
   BOTÕES DO MODAL
═══════════════════════════════════════════ */
document.getElementById('btn-novo-evento').addEventListener('click', () => abrirModal());
document.getElementById('modal-fechar').addEventListener('click', fecharModal);
document.getElementById('btn-cancelar').addEventListener('click', fecharModal);
document.getElementById('btn-salvar').addEventListener('click', salvarEvento);

// Fechar modal ao clicar fora
document.getElementById('modal-fundo').addEventListener('click', e => {
  if (e.target === e.currentTarget) fecharModal();
});

/* ═══════════════════════════════════════════
   BOTÕES DO POPUP
═══════════════════════════════════════════ */
document.getElementById('popup-btn-editar').addEventListener('click', () => {
  if (popupEventoId) abrirModal(popupEventoId);
});

document.getElementById('popup-btn-excluir').addEventListener('click', () => {
  if (!popupEventoId) return;
  eventos = eventos.filter(e => e.id !== popupEventoId);
  fecharPopup();
  renderizar();
});

// Fechar popup ao clicar fora dele
document.addEventListener('click', e => {
  const popup = document.getElementById('popup-evento');
  if (popup.classList.contains('aberto') && !popup.contains(e.target) && !e.target.dataset.id) {
    fecharPopup();
  }
});

/* ═══════════════════════════════════════════
   MENU LATERAL
═══════════════════════════════════════════ */
document.querySelectorAll('.lateral-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.lateral-item').forEach(i => i.classList.remove('ativo'));
    item.classList.add('ativo');
  });
});

/* ═══════════════════════════════════════════
   INICIALIZAR
═══════════════════════════════════════════ */
renderizar();
