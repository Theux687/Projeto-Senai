document.addEventListener('DOMContentLoaded', () => {

    const daysDefault = 90;
    let currentDays = daysDefault;

    let lastDataset = [];

    // Seleciona automaticamente os 4 cards em ordem
    const metricCards = document.querySelectorAll(".metric-card");

    // Cada card recebe valores dinamicamente
    const card1_value = metricCards[0].querySelector(".metric-value");
    const card1_label = metricCards[0].querySelector(".metric-change span");

    const card2_value = metricCards[1].querySelector(".metric-value");
    const card2_label = metricCards[1].querySelector(".metric-change span");

    const card3_value = metricCards[2].querySelector(".metric-value");
    const card3_label = metricCards[2].querySelector(".metric-change span");

    const card4_value = metricCards[3].querySelector(".metric-value");
    const card4_label = metricCards[3].querySelector(".metric-change span");

    const measurementsTbody = document.querySelector('#measurementsTable tbody');
    const exportCsvBtn = document.getElementById('exportCsv');

    const COST_PER_KWH = 0.85;

    const ctx = document.getElementById('energyChart').getContext('2d');

    const energyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Consumo (kWh)',
                data: [],
                fill: true,
                tension: 0.35,
                borderWidth: 2,
                pointRadius: 3,
                backgroundColor: 'rgba(45,90,160,0.08)',
                borderColor: 'rgba(45,90,160,1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            onClick: (evt, activePoints) => {
                if (activePoints.length > 0) {
                    const index = activePoints[0].index;
                    const date = energyChart.data.labels[index];
                    const kwh = energyChart.data.datasets[0].data[index];

                    const row = lastDataset.find(d => d.date === date);

                    updateCardsOnClick(date, kwh, row.kw);
                }
            },

            scales: {
                x: {
                    grid: { display: false },
                    ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 10 }
                },
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' }
                }
            },

            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => `${ctx.parsed.y} kWh`
                    }
                }
            }
        }
    });

    function fetchSimulatedData(days = 90) {
        const data = [];
        const now = new Date();

        for (let i = days - 1; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(now.getDate() - i);

            const iso = d.toISOString().slice(0, 10);

            const base = 120 + (Math.sin(i / 7) * 12) + (Math.cos(i / 14) * 6);
            const noise = (Math.random() - 0.5) * 8;

            const kwh = Math.max(20, Math.round((base + noise) * 10) / 10);

            const kw = Math.round((kwh / 24) * 10) / 10 + (Math.random() * 2);

            data.push({ date: iso, kwh, kw });
        }

        return Promise.resolve(data);
    }

    async function updateForDays(days) {
        currentDays = days;

        const data = await fetchSimulatedData(days);
        lastDataset = data;

        const labels = data.map(d => d.date);
        const values = data.map(d => d.kwh);

        energyChart.data.labels = labels;
        energyChart.data.datasets[0].data = values;
        energyChart.update();

        const total = values.reduce((a,b)=>a+b,0);
        const peak = Math.max(...values);
        const peakIndex = values.indexOf(peak);
        const peakWhen = labels[peakIndex];
        const savings = total * 0.05;
        const cost = total * COST_PER_KWH;

        // PREENCHER CARDS
        card1_value.textContent = `${total.toFixed(1)} kWh`;
        card1_label.textContent = `Últimos ${days} dias`;

        card2_value.textContent = `${savings.toFixed(1)} kWh`;
        card2_label.textContent = "+5% estimado";

        card3_value.textContent = `${peak.toFixed(1)} kW`;
        card3_label.textContent = peakWhen;

        card4_value.textContent = `R$ ${cost.toFixed(2)}`;
        card4_label.textContent = "Estimado";

        fillMeasurementsTable(data.slice(-10).reverse());
    }

    function updateCardsOnClick(date, kwh, kw) {

        const saving = kwh * 0.05;
        const cost = kwh * COST_PER_KWH;

        card1_value.textContent = `${kwh.toFixed(1)} kWh`;
        card1_label.textContent = date;

        card2_value.textContent = `${saving.toFixed(1)} kWh`;
        card2_label.textContent = "Dia selecionado";

        card3_value.textContent = `${kw.toFixed(1)} kW`;
        card3_label.textContent = date;

        card4_value.textContent = `R$ ${cost.toFixed(2)}`;
        card4_label.textContent = "Dia selecionado";
    }

    function fillMeasurementsTable(rows) {
        measurementsTbody.innerHTML = '';

        rows.forEach(r => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${r.date}</td>
                <td>${r.kwh.toFixed(1)}</td>
                <td>${r.kw.toFixed(1)}</td>
                <td>-</td>
            `;
            measurementsTbody.appendChild(tr);
        });
    }

    function exportCsv() {
        const labels = energyChart.data.labels;
        const values = energyChart.data.datasets[0].data;

        const rows = [["date","kwh"]];
        for (let i = 0; i < labels.length; i++) {
            rows.push([labels[i], values[i]]);
        }

        const csvContent = rows.map(r => r.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv' });

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;

        const today = new Date().toISOString().slice(0,10);
        a.download = `energia_${today}.csv`;

        document.body.appendChild(a);
        a.click();

        a.remove();
        URL.revokeObjectURL(url);
    }

    exportCsvBtn.addEventListener('click', exportCsv);

    document.querySelectorAll('.btn-period').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.btn-period').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updateForDays(parseInt(btn.dataset.days));
        });
    });

    updateForDays(currentDays);

});
