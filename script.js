let dataBelanja = JSON.parse(localStorage.getItem('belanjaan')) || [];
const itemName = document.getElementById('itemName');
const itemPrice = document.getElementById('itemPrice');
const addBtn = document.getElementById('addBtn');
const listContainer = document.getElementById('listContainer');
const totalPrice = document.getElementById('totalPrice');
const resetBtn = document.getElementById('resetBtn');

// Elemen Modal
const modal = document.getElementById('customModal');
const confirmBtn = document.getElementById('confirmBtn');
const cancelBtn = document.getElementById('cancelBtn');

// Fungsi Update Tampilan
function updateUI() {
    listContainer.innerHTML = '';
    let total = 0;

    dataBelanja.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'item-belanja';
        div.innerHTML = `
            <div class="info-barang">
                <span class="nama-item">${item.nama}</span>
                <span class="tanggal-item">${item.waktu}</span>
                <span class="harga-item">Rp ${item.harga.toLocaleString('id-ID')}</span>
            </div>
            <button onclick="hapusSatu(${index})" class="btn-hapus-satu">Hapus</button>
        `;
        listContainer.appendChild(div);
        total += item.harga;
    });

    totalPrice.innerText = `Rp ${total.toLocaleString('id-ID')}`;
    localStorage.setItem('belanjaan', JSON.stringify(dataBelanja));
}

// Tambah Barang + Jam Real-time
addBtn.addEventListener('click', () => {
    const name = itemName.value;
    const price = itemPrice.value;

    if (name && price) {
        const sekarang = new Date();
        const opsi = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const waktuFormat = sekarang.toLocaleDateString('id-ID', opsi);
        const jamFormat = sekarang.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

        dataBelanja.push({
            nama: name,
            harga: parseInt(price),
            waktu: `${waktuFormat} - ${jamFormat}`
        });

        updateUI();
        itemName.value = '';
        itemPrice.value = '';
    }
});

// Logika Hapus Satu
window.hapusSatu = (index) => {
    dataBelanja.splice(index, 1);
    updateUI();
};

// Logika Modal Hapus Semua
resetBtn.addEventListener('click', () => {
    if(dataBelanja.length > 0) modal.style.display = 'block';
});

cancelBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

confirmBtn.addEventListener('click', () => {
    dataBelanja = [];
    updateUI();
    modal.style.display = 'none';
});

// Jalankan saat startup
updateUI();