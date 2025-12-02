document.addEventListener("DOMContentLoaded", () => {

    const tableBody = document.querySelector("#contractsTable tbody");

    // ---- CONTRATOS REAIS ADICIONADOS ----
    const sampleContracts = [
        { num: "CT-001", empresa: "Alfa Serviços Industriais LTDA", tipo: "Manutenção", valor: 3900, venc: "2025-09-10", status: "ativo" },
        { num: "CT-002", empresa: "Construtora Horizonte S/A", tipo: "Fornecimento", valor: 72000, venc: "2025-12-01", status: "renovado" },
        { num: "CT-003", empresa: "Supermercados BomPreço", tipo: "Limpeza", valor: 5200, venc: "2025-02-05", status: "vencido" },
        { num: "CT-004", empresa: "Clínica Vida Mais", tipo: "Manutenção Predial", valor: 2700, venc: "2025-08-20", status: "ativo" },
        { num: "CT-005", empresa: "TechMaster Informática", tipo: "Suporte Técnico", valor: 4300, venc: "2025-03-14", status: "renovado" }
    ];

    function fillTable() {
        tableBody.innerHTML = "";

        sampleContracts.forEach(c => {
            tableBody.innerHTML += `
                <tr>
                    <td>${c.num}</td>
                    <td>${c.empresa}</td>
                    <td>${c.tipo}</td>
                    <td>R$ ${c.valor.toLocaleString()}</td>
                    <td>${c.venc}</td>
                    <td><span class="status ${c.status}">${c.status.toUpperCase()}</span></td>
                    <td>
                        <button class="action-btn" onclick="viewContract('${c.num}')">Ver</button>
                    </td>
                </tr>
            `;
        });
    }

    function updateCards() {
        let total = sampleContracts.length;
        let expiring = sampleContracts.filter(c => c.status === "vencido").length;
        let renewed = sampleContracts.filter(c => c.status === "renovado").length;
        let value = sampleContracts.reduce((a,b)=>a+b.valor, 0);

        document.getElementById("totalContracts").textContent = total;
        document.getElementById("contractsExpiring").textContent = expiring;
        document.getElementById("contractsRenewed").textContent = renewed;
        document.getElementById("totalValue").textContent = "R$ " + value.toLocaleString();
    }

    fillTable();
    updateCards();
});


// ------------------- ABRIR CONTRATO -------------------
function viewContract(num) {
    window.location.href = `contratos/${num}.html`;  // abre a página do contrato
}
