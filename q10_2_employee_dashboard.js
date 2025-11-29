// Q2 - Employee Status Dashboard using XMLHttpRequest + PATCH

const API_URL = 'http://localhost:3002/employees';

function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', API_URL, true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const employees = JSON.parse(xhr.responseText);
      renderEmployees(employees);
    }
  };
  xhr.onerror = function () {
    showError('Failed to load employees');
  };
  xhr.send();
}

function renderEmployees(employees) {
  const tbody = document.getElementById('employeeBody');
  tbody.innerHTML = '';

  employees.forEach(emp => {
    const row = document.createElement('tr');
    row.dataset.id = emp.id;

    const statusClass = emp.status === 'active' ? 'active' : 'inactive';
    const newStatus = emp.status === 'active' ? 'inactive' : 'active';

    row.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.department}</td>
      <td><span class="toggle-btn ${statusClass}">${emp.status.toUpperCase()}</span></td>
      <td>
        <button class="toggle-btn ${statusClass}" onclick="toggleStatus(${emp.id}, '${newStatus}', this)">
          Toggle to ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}
        </button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function toggleStatus(empId, newStatus, btn) {
  const row = btn.closest('tr');
  row.classList.add('loading');
  btn.disabled = true;

  const xhr = new XMLHttpRequest();
  const url = `${API_URL}/${empId}`;
  xhr.open('PATCH', url, true);
  xhr.setRequestHeader('Content-Type', 'application/json');

  const oldRow = row.cloneNode(true);

  xhr.onload = function () {
    if (xhr.status === 200) {
      const updated = JSON.parse(xhr.responseText);
      const statusCell = row.querySelector('td:nth-child(3) span');
      const statusClass = updated.status === 'active' ? 'active' : 'inactive';
      statusCell.textContent = updated.status.toUpperCase();
      statusCell.className = `toggle-btn ${statusClass}`;

      const toggleBtn = row.querySelector('button');
      const nextStatus = updated.status === 'active' ? 'inactive' : 'active';
      toggleBtn.textContent = `Toggle to ${nextStatus.charAt(0).toUpperCase() + nextStatus.slice(1)}`;
      toggleBtn.className = `toggle-btn ${statusClass}`;
      toggleBtn.onclick = function () {
        toggleStatus(empId, nextStatus, this);
      };

      row.classList.remove('loading');
      btn.disabled = false;
      clearError();
    }
  };

  xhr.onerror = function () {
    row.parentNode.replaceChild(oldRow, row);
    showError('Failed to update employee status');
  };

  xhr.send(JSON.stringify({ status: newStatus }));
}

function showError(msg) {
  document.getElementById('errorMessage').textContent = msg;
}

function clearError() {
  document.getElementById('errorMessage').textContent = '';
}

// Load on page load
loadEmployees();
