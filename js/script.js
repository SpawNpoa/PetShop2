// ============================================================================
// Funcionalidades JavaScript do site PetShop
// - Atualização da hora atual exibida no rodapé
// - Espaço reservado para futuras interações da interface
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    const spanHoraAtual = document.getElementById('horario-atual');

    // Atualiza o conteúdo de um elemento com a hora atual formatada em pt-BR
    function atualizarHoraAtual() {
        if (!spanHoraAtual) return;

        const agora = new Date();
        const horaFormatada = agora.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        spanHoraAtual.textContent = horaFormatada;
    }

    // Inicia a exibição da hora, se o elemento existir na página
    atualizarHoraAtual();
    setInterval(atualizarHoraAtual, 1000);
});

