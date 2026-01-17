window.Logs = {
  init: function() {
    this.loadLogs();
    this.bindEvents();
  },

  bindEvents: function() {
    document.getElementById('refreshLogs').addEventListener('click', () => this.loadLogs());
    document.getElementById('logTableFilter').addEventListener('change', () => this.loadLogs());
    document.getElementById('logTypeFilter').addEventListener('change', () => this.loadLogs());
  },

  loadLogs: async function() {
    const tableFilter = document.getElementById('logTableFilter').value;
    const typeFilter = document.getElementById('logTypeFilter').value;
    const tbody = document.getElementById('logsTableBody');
    
    tbody.innerHTML = '<tr><td colspan="5">Yükleniyor...</td></tr>';

    try {
      let url = '/api/logs?limit=100';
      if (tableFilter) url += `&table=${tableFilter}`;
      if (typeFilter) url += `&type=${typeFilter}`;

      const res = await fetch(url);
      const json = await res.json();

      if (!json.success) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-danger">Hata: ${json.message || 'Bilinmeyen hata'}</td></tr>`;
        return;
      }

      const logs = json.data;
      if (logs.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Kayıt bulunamadı.</td></tr>';
        return;
      }

      tbody.innerHTML = logs.map(log => {
        const date = new Date(log.operation_time).toLocaleString('tr-TR');
        const oldData = log.old_data ? JSON.stringify(log.old_data, null, 2) : '-';
        const newData = log.new_data ? JSON.stringify(log.new_data, null, 2) : '-';
        
        // Format changes nicely
        let changesHtml = '';
        if (log.operation_type === 'UPDATE') {
          changesHtml = `<div style="font-size: 12px; font-family: monospace;">
            <div style="color: #d32f2f;">Eski: ${oldData}</div>
            <div style="color: #388e3c;">Yeni: ${newData}</div>
          </div>`;
        } else if (log.operation_type === 'INSERT') {
           changesHtml = `<div style="font-size: 12px; font-family: monospace; color: #388e3c;">${newData}</div>`;
        } else {
           changesHtml = `<div style="font-size: 12px; font-family: monospace; color: #d32f2f;">${oldData}</div>`;
        }

        return `
          <tr>
            <td>${date}</td>
            <td>${log.table_name}</td>
            <td><span class="badge ${this.getBadgeClass(log.operation_type)}">${log.operation_type}</span></td>
            <td>${log.record_id}</td>
            <td>${changesHtml}</td>
          </tr>
        `;
      }).join('');

    } catch (err) {
      console.error(err);
      tbody.innerHTML = `<tr><td colspan="5" class="text-danger">Bağlantı hatası: ${err.message}</td></tr>`;
    }
  },

  getBadgeClass: function(type) {
    if (type === 'INSERT') return 'bg-success';
    if (type === 'UPDATE') return 'bg-warning text-dark';
    if (type === 'DELETE') return 'bg-danger';
    return 'bg-secondary';
  }
};
