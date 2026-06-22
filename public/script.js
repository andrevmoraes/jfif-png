// ==========================================
// CONVERSOR JFIF → PNG - Script Frontend
// ==========================================

const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const statusMessage = document.getElementById('statusMessage');
const progressContainer = document.getElementById('progressContainer');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const resultsContainer = document.getElementById('resultsContainer');
const filesList = document.getElementById('filesList');
const convertedCount = document.getElementById('convertedCount');
const failedCount = document.getElementById('failedCount');
const downloadAllBtn = document.getElementById('downloadAllBtn');
const newConversionBtn = document.getElementById('newConversionBtn');

let currentResults = [];

// ==========================================
// Drag and Drop
// ==========================================

uploadBox.addEventListener('click', () => fileInput.click());

uploadBox.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadBox.classList.add('dragover');
});

uploadBox.addEventListener('dragleave', () => {
  uploadBox.classList.remove('dragover');
});

uploadBox.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadBox.classList.remove('dragover');
  
  const files = Array.from(e.dataTransfer.files);
  handleFiles(files);
});

fileInput.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);
  handleFiles(files);
});

// ==========================================
// Handle File Upload and Conversion
// ==========================================

async function handleFiles(files) {
  // Validar se há arquivos
  if (files.length === 0) {
    showStatus('Nenhum arquivo selecionado', 'warning');
    return;
  }

  // Validar tipos de arquivo
  const validFiles = files.filter(file => {
    const ext = file.name.split('.').pop().toLowerCase();
    return ['jfif', 'jpg', 'jpeg'].includes(ext);
  });

  if (validFiles.length === 0) {
    showStatus('❌ Nenhum arquivo JFIF ou JPG detectado', 'error');
    return;
  }

  if (validFiles.length < files.length) {
    showStatus(`⚠️ ${files.length - validFiles.length} arquivo(s) ignorado(s) (tipo inválido)`, 'warning');
  }

  // Preparar upload
  const formData = new FormData();
  validFiles.forEach(file => {
    formData.append('images', file);
  });

  // Mostrar progresso
  hideUploadBox();
  showProgress();

  try {
    // Enviar arquivos
    const response = await fetch('/api/convert', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error('Erro na resposta do servidor');
    }

    const data = await response.json();
    
    // Processar resultados
    processResults(data);
  } catch (error) {
    showStatus(`❌ Erro: ${error.message}`, 'error');
    showUploadBox();
  } finally {
    hideProgress();
  }
}

// ==========================================
// Processar e Exibir Resultados
// ==========================================

function processResults(data) {
  currentResults = data.results;

  // Atualizar estatísticas
  convertedCount.textContent = data.converted;
  failedCount.textContent = data.failed;

  // Exibir arquivos convertidos
  filesList.innerHTML = '';
  
  data.results.forEach(result => {
    const fileItem = document.createElement('div');
    fileItem.className = `file-item ${result.success ? '' : 'error'}`;
    
    const icon = result.success ? '✓' : '✗';
    const statusText = result.success ? 'Convertido' : `Erro: ${result.error}`;
    
    fileItem.innerHTML = `
      <div class="file-info">
        <div class="file-name">${result.original} → ${result.converted || '---'}</div>
        <div class="file-status">${statusText}</div>
      </div>
      <div class="file-icon">${icon}</div>
    `;
    
    filesList.appendChild(fileItem);
  });

  // Exibir resultados
  showResults();
  
  // Mensagem de sucesso
  if (data.failed === 0) {
    showStatus(`✓ ${data.converted} arquivo(s) convertido(s) com sucesso!`, 'success');
  }
}

// ==========================================
// Download Functions
// ==========================================

downloadAllBtn.addEventListener('click', async () => {
  downloadAllBtn.disabled = true;
  downloadAllBtn.textContent = '📦 Baixando...';

  try {
    const response = await fetch('/download-all');
    
    if (!response.ok) {
      throw new Error('Erro ao fazer download');
    }

    // Criar blob e fazer download
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'imagens-convertidas.zip';
    document.body.appendChild(link);
    link.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(link);

    showStatus('✓ Download concluído!', 'success');
  } catch (error) {
    showStatus(`❌ Erro no download: ${error.message}`, 'error');
  } finally {
    downloadAllBtn.disabled = false;
    downloadAllBtn.textContent = '📦 Baixar Tudo (ZIP)';
  }
});

// ==========================================
// UI Functions
// ==========================================

function showStatus(message, type = 'info') {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
  statusMessage.style.display = 'block';

  // Auto-hide after 5 seconds
  if (type !== 'error') {
    setTimeout(() => {
      statusMessage.style.display = 'none';
    }, 5000);
  }
}

function showProgress() {
  progressContainer.style.display = 'block';
  let progress = 0;
  
  const interval = setInterval(() => {
    progress += Math.random() * 30;
    if (progress > 90) progress = 90;
    
    progressFill.style.width = progress + '%';
  }, 200);

  // Completar progresso
  return interval;
}

function hideProgress() {
  progressFill.style.width = '100%';
  
  setTimeout(() => {
    progressContainer.style.display = 'none';
    progressFill.style.width = '0%';
  }, 500);
}

function showResults() {
  resultsContainer.style.display = 'block';
  uploadBox.style.display = 'none';
}

function hideUploadBox() {
  uploadBox.style.display = 'none';
}

function showUploadBox() {
  uploadBox.style.display = 'flex';
  resultsContainer.style.display = 'none';
}

// Reset para nova conversão
newConversionBtn.addEventListener('click', () => {
  fileInput.value = '';
  filesList.innerHTML = '';
  statusMessage.style.display = 'none';
  showUploadBox();
});

// ==========================================
// Inicialização
// ==========================================

console.log('✓ Conversor JFIF → PNG carregado');
