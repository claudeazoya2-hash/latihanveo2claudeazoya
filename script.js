const hospitals = [
  {
    name: 'RSUD Dr. Soetomo',
    city: 'Surabaya',
    beds: 720,
    type: 'Rumah Sakit Umum Daerah',
    phone: '(031) 5501234',
    address: 'Jl. Mayjen Prof. Dr. Moestopo No. 6-8'
  },
  {
    name: 'RSUP Dr. Cipto Mangunkusumo',
    city: 'Jakarta',
    beds: 1000,
    type: 'Rumah Sakit Umum Pusat',
    phone: '(021) 1500 567',
    address: 'Jl. Diponegoro No. 71'
  },
  {
    name: 'RSUP Dr. Sardjito',
    city: 'Yogyakarta',
    beds: 770,
    type: 'Rumah Sakit Pendidikan',
    phone: '(0274) 582361',
    address: 'Jalan Kesehatan No. 1'
  },
  {
    name: 'RSUP Dr. Hasan Sadikin',
    city: 'Bandung',
    beds: 897,
    type: 'Rumah Sakit Pendidikan',
    phone: '(022) 203 3456',
    address: 'Jl. Pasteur No. 38'
  },
  {
    name: 'RSUP Sanglah',
    city: 'Denpasar',
    beds: 740,
    type: 'Rumah Sakit Umum Pusat',
    phone: '(0361) 227911',
    address: 'Jl. Diponegoro No. 2'
  }
];

const hospitalList = document.getElementById('hospitalList');
const searchInput = document.getElementById('searchInput');

function renderHospitals(data) {
  if (!data.length) {
    hospitalList.innerHTML = '<p class="empty">Tidak ada rumah sakit yang cocok.</p>';
    return;
  }

  hospitalList.innerHTML = data
    .map(hospital => `
      <article class="card">
        <h2>${hospital.name}</h2>
        <p>${hospital.type}</p>
        <div class="meta">
          <p><strong>Kota:</strong> ${hospital.city}</p>
          <p><strong>Jumlah tempat tidur:</strong> ${hospital.beds}</p>
          <p><strong>Telepon:</strong> ${hospital.phone}</p>
          <p><strong>Alamat:</strong> ${hospital.address}</p>
        </div>
      </article>
    `)
    .join('');
}

function filterHospitals(query) {
  const normalized = query.trim().toLowerCase();
  return hospitals.filter(hospital => {
    return (
      hospital.name.toLowerCase().includes(normalized) ||
      hospital.city.toLowerCase().includes(normalized) ||
      hospital.type.toLowerCase().includes(normalized)
    );
  });
}

searchInput.addEventListener('input', event => {
  const filtered = filterHospitals(event.target.value);
  renderHospitals(filtered);
});

renderHospitals(hospitals);
