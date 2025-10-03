const headerUtama = document.getElementById('header-utama');
if (headerUtama) {
    headerUtama.textContent = 'Seleksi ID Berhasil';
}

const produkItems = document.getElementsByClassName('produk-item');

Array.from(produkItems).forEach(element => {

    element.classList.add('tebal');
 
    element.classList.add('updated');
});


const pendingElement = document.querySelector('[data-status="pending"]');
if (pendingElement) {
   
    pendingElement.style.backgroundColor = 'yellow';
}


const listItems = document.querySelectorAll('#daftar-baru li');
listItems.forEach(item => {

    item.innerHTML = '<span>Konten Baru dari JS</span>';
});