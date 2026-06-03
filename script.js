// Configurações do Sistema (Constantes)
const CAPACIDADE_MAXIMA = 1000;
const INCREMENTO = 200;

// Estado da Aplicação
let volumeAtual = 0;

// Mapeamento dos Elementos do DOM
const volumeDisplay = document.getElementById('volume-display');
const barraProgresso = document.getElementById('barra-progresso');
const alertaCritico = document.getElementById('alerta-critico');
const btnAdicionar = document.getElementById('btn-adicionar');
const btnEsvaziar = document.getElementById('btn-esvaziar');

/**
 * Atualiza os elementos visuais da IHM com base no volume atual.
 */
function atualizarInterface() {
    // 1. Atualiza o texto do volume
    volumeDisplay.textContent = volumeAtual;

    // 2. Calcula e atualiza a porcentagem da barra de progresso
    const porcentagem = (volumeAtual / CAPACIDADE_MAXIMA) * 100;
    barraProgresso.style.width = `${porcentagem}%`;

    // 3. Checa as regras de segurança/Nível Crítico (1000L)
    if (volumeAtual >= CAPACIDADE_MAXIMA) {
        // Ativa alertas visuais
        alertaCritico.classList.remove('hidden');
        barraProgresso.classList.add('barra-critica');
        
        // Bloqueia a entrada de novos líquidos (Trava do Sistema)
        btnAdicionar.disabled = true;
    } else {
        // Reseta os estados de erro/alerta
        alertaCritico.classList.add('hidden');
        barraProgresso.classList.remove('barra-critica');
        btnAdicionar.disabled = false;
    }
}

/**
 * Evento para adicionar volume ao tanque
 */
btnAdicionar.addEventListener('click', () => {
    // Validação de segurança redundante
    if (volumeAtual + INCREMENTO <= CAPACIDADE_MAXIMA) {
        volumeAtual += INCREMENTO;
        atualizarInterface();
    }
});

/**
 * Evento para esvaziar o tanque (Reset / Limpeza)
 */
btnEsvaziar.addEventListener('click', () => {
    volumeAtual = 0;
    atualizarInterface();
});

// Inicializa a interface no estado correto (0L)
atualizarInterface();