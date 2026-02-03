async function loadData() {
    const response = await fetch('/api/candidates');
    const data = await response.json();
    const container = document.getElementById('positionsContainer');
    container.innerHTML = '';

    data.positions.forEach((pos, pIdx) => {
        let html = `<div class="card"><h2>${pos.name}</h2>`;
        pos.candidates.forEach((cand, cIdx) => {
            html += `
                <div class="candidate-row">
                    <span>${cand.name} <strong>(${cand.votes} votes)</strong></span>
                    <button onclick="castVote(${pIdx}, ${cIdx})">Vote</button>
                </div>`;
        });
        html += `</div>`;
        container.innerHTML += html;
    });
}

async function castVote(posId, candId) {
    await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ posId, candId })
    });
    loadData(); // Refresh UI after voting
}

loadData();