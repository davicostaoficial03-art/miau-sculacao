// Preços ilustrativos para fins de demonstração do projeto.
const formulario = document.getElementById("formAgendamento");

if (formulario) {
    const seletorServico = document.getElementById("servico");
    const adicionais = document.querySelectorAll(".adicional");
    const textoServico = document.getElementById("servicoSelecionado");
    const textoAdicionais = document.getElementById("totalAdicionais");
    const textoTotal = document.getElementById("totalGeral");

    const formatarMoeda = (valor) =>
        valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    function calcularTotal() {
        const opcao = seletorServico.options[seletorServico.selectedIndex];
        const precoServico = Number(opcao.dataset.price || 0);
        let totalAdicionais = 0;
        const itensAdicionais = [];

        adicionais.forEach((item) => {
            if (item.checked) {
                const preco = Number(item.dataset.price || 0);
                totalAdicionais += preco;
                itensAdicionais.push(`${item.value} (${formatarMoeda(preco)})`);
            }
        });

        if (seletorServico.value) {
            textoServico.textContent =
                `${opcao.textContent.trim()} — ${formatarMoeda(precoServico)}`;
        } else {
            textoServico.textContent = "Selecione um serviço para ver o preço.";
        }

        textoAdicionais.textContent = formatarMoeda(totalAdicionais);
        textoTotal.textContent = formatarMoeda(precoServico + totalAdicionais);
    }

    seletorServico.addEventListener("change", calcularTotal);
    adicionais.forEach((item) => item.addEventListener("change", calcularTotal));

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        const opcao = seletorServico.options[seletorServico.selectedIndex];
        const precoServico = Number(opcao.dataset.price || 0);
        const totalAdicionais = Array.from(adicionais)
            .filter((item) => item.checked)
            .reduce((soma, item) => soma + Number(item.dataset.price || 0), 0);
        const total = precoServico + totalAdicionais;

        const confirmacao = [
            "Solicitação preparada!",
            `Responsável: ${document.getElementById("nome").value}`,
            `Animal: ${document.getElementById("animal").value}`,
            `Serviço: ${opcao.textContent.trim()}`,
            `Total estimado: ${formatarMoeda(total)}`,
            "",
            "Este site é uma demonstração: a solicitação não foi enviada a uma clínica."
        ].join("\\n");

        alert(confirmacao);
    });

    calcularTotal();
}
