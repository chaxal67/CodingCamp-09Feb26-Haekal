document.addEventListener('DOMContentLoaded', () => {
  
    const welcomeText = document.getElementById('welcome-text');
    const nameInput = document.getElementById('nickname-input');
    const setNameBtn = document.getElementById('set-name-btn');

    if (welcomeText && nameInput && setNameBtn) {
        setNameBtn.addEventListener('click', () => {
            const name = nameInput.value.trim();
            if (name) {
            
                welcomeText.textContent = `Hi ${name}, Selamat Datang di MyCompany`;
                welcomeText.style.color = '#3b82f6'; 
                showToast(`Halo ${name}, nama disimpan!`);
                nameInput.value = '';
            } else {
                showToast("Masukkan nama dulu!", "error");
            }
        });
    }

    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); 

            const nameVal = document.getElementById('form-name').value;
            const emailVal = document.getElementById('form-email').value;
            const messageVal = document.getElementById('form-message').value;

            
            if (!nameVal || !emailVal || !messageVal) {
                showToast("Isi semua kolom!", "error");
                return;
            }

            const resultDiv = document.getElementById('form-result');
            if (resultDiv) {
                document.getElementById('result-name').textContent = `Nama: ${nameVal}`;
                document.getElementById('result-email').textContent = `Email: ${emailVal}`;
                document.getElementById('result-message').textContent = `Pesan: ${messageVal}`;
                
                resultDiv.classList.remove('hidden');
                showToast("Data ditampilkan di bawah.");
            }
        });
    }

    // 3. Helper Toast Notification
    function showToast(message, type = 'success') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        if (type === 'error') toast.style.borderLeftColor = '#ef4444';

        toast.innerHTML = `
            <span>${type === 'success' ? '✅' : '⚠️'}</span>
            <span class="font-medium text-sm text-slate-700">${message}</span>
        `;

        container.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
});