const allShips = ['Nava Camelia', 'Remorcher Dunărea 4', 'Barja Transport 09'];
let currentRole = 'admin';
let currentShip = 'Nava Camelia';

function render() {
  const vis = currentRole === 'admin' ? allShips : ['Nava Camelia'];
  if (!vis.includes(currentShip)) {
    currentShip = vis[0];
  }

  document.getElementById('shipButtons').innerHTML = vis.map(s =>
    `<button class="ship-btn ${s === currentShip ? 'selected' : ''}" onclick="selectShip('${s}')">🚢 ${s}</button>`
  ).join('');

  document.getElementById('selectedShipName').textContent = currentShip;

  const badge = document.getElementById('accessBadge');
  const permTitle = document.getElementById('permTitle');
  const permDesc = document.getElementById('permDesc');

  if (currentRole === 'admin') {
    badge.textContent = 'Acces complet: 3 nave vizibile';
    badge.className = 'status-badge badge-admin';
    permTitle.textContent = 'Administrator Flotă';
    permDesc.textContent = 'Poți acorda sau retrage drepturi pe nave';
    permDesc.className = 'detail-sub';
  } else {
    badge.textContent = 'Acces restricționat: 1 navă vizibilă';
    badge.className = 'status-badge badge-op';
    permTitle.textContent = 'Operator Navă Alocată';
    permDesc.textContent = 'Celelalte nave din flotă sunt complet ascunse';
    permDesc.className = 'detail-sub red';
  }
}

function setRole(role) {
  currentRole = role;
  document.getElementById('btnAdmin').className = role === 'admin' ? 'role-btn active-admin' : 'role-btn';
  document.getElementById('btnOp').className = role === 'operator' ? 'role-btn active-op' : 'role-btn';
  render();
}

function selectShip(ship) {
  if (ship === 'Nava Camelia') {
    window.location.href = 'nava-camelia.html';
    return;
  }
  currentShip = ship;
  render();
}

render();
