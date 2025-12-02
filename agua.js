document.addEventListener("DOMContentLoaded", () => {

    let DAYS = 90;
    const COST_PER_M3 = 6.10;

    const tableBody = document.querySelector("#waterTable tbody");

    const cardTotal = document.getElementById("card_total");
    const cardPeak = document.getElementById("card_peak");
    const cardAverage = document.getElementById("card_average");
    const cardCost = document.getElementById("card_cost");

    const ctx = document.getElementById("waterChart").getContext("2d");

    let lastData = [];

    const chart = new Chart(ctx, {
        type: "line",
        data: { labels: [], datasets: [{
            label: "Consumo (m³)",
            data: [],
            borderColor: "#2a7be4",
            fill: true,
            tension: 0.35,
            backgroundColor: "rgba(42,123,228,0.09)"
        }]},
        options: {
            responsive: true,
            onClick(evt, active) {
                if(active.length){
                    let i = active[0].index;
                    updateCardsOnClick(lastData[i]);
                }
            }
        }
    });

    function generateData(days){
        let arr=[];
        let now=new Date();
        for(let i=days;i>=1;i--){
            let d=new Date(now);
            d.setDate(d.getDate()-i);

            let value = 30 + Math.sin(i/5)*5 + Math.random()*4;
            let pressure = 2.5 + Math.random()*0.6;

            arr.push({
                date: d.toISOString().slice(0,10),
                m3: Number(value.toFixed(1)),
                pressure: Number(pressure.toFixed(2))
            });
        }
        return arr;
    }

    function updateCardsOnClick(row){
        animateValue(cardTotal, row.m3 + " m³");
        animateValue(cardPeak, row.m3 + " m³");
        animateValue(cardAverage, (row.m3/24).toFixed(1) + " m³");
        animateValue(cardCost, "R$ "+(row.m3*COST_PER_M3).toFixed(2));
    }

    function animateValue(el, finalValue){
        el.style.opacity="0";
        setTimeout(()=>{
            el.textContent = finalValue;
            el.style.opacity="1";
        },150);
    }

    function fillTable(data){
        tableBody.innerHTML="";
        data.slice(-10).reverse().forEach(r=>{
            tableBody.innerHTML += `
                <tr>
                    <td>${r.date}</td>
                    <td>${r.m3}</td>
                    <td>${r.pressure}</td>
                    <td>-</td>
                </tr>
            `;
        });
    }

    function updateDashboard(days){
        DAYS = days;
        lastData = generateData(days);

        const labels = lastData.map(d=>d.date);
        const values = lastData.map(d=>d.m3);

        chart.data.labels = labels;
        chart.data.datasets[0].data = values;
        chart.update();

        const total = values.reduce((a,b)=>a+b,0);
        const peak = Math.max(...values);
        const avg = total / values.length;

        animateValue(cardTotal, total.toFixed(1)+" m³");
        animateValue(cardPeak, peak.toFixed(1)+" m³");
        animateValue(cardAverage, avg.toFixed(1)+" m³");
        animateValue(cardCost, "R$ "+(total*COST_PER_M3).toFixed(2));

        fillTable(lastData);
    }

    document.querySelectorAll(".btn-period").forEach(btn=>{
        btn.onclick = ()=>{
            document.querySelectorAll(".btn-period").forEach(b=>b.classList.remove("active"));
            btn.classList.add("active");
            updateDashboard(Number(btn.dataset.days));
        }
    });

    updateDashboard(DAYS);
});
