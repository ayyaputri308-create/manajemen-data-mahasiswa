// ARRAY untuk menyimpan data mahasiswa
// Saat halaman dibuka, coba ambil data lama dari localStorage
let dataMahasiswa = JSON.parse(localStorage.getItem('dataMahasiswa')) || [];

// Variabel untuk menyimpan index yang sedang diedit
let editIndex = -1;

// Fungsi untuk menyimpan array ke localStorage
function simpanLocalStorage() {
  localStorage.setItem('dataMahasiswa', JSON.stringify(dataMahasiswa));
}

// Fungsi untuk menampilkan data ke tabel
function tampilkanData() {
  const tabel = document.getElementById('tabelMahasiswa');
  tabel.innerHTML = "";

  for (let i = 0; i < dataMahasiswa.length; i++) {
    const mhs = dataMahasiswa[i];
    const baris = `
      <tr>
        <td>${i + 1}</td>
        <td>${mhs.nim}</td>
        <td>${mhs.nama}</td>
        <td>${mhs.jurusan}</td>
        <td>${mhs.semester}</td>
        <td class="actions">
          <button class="btn-edit" onclick="editMahasiswa(${i})">Edit</button>
          <button class="btn-delete" onclick="hapusMahasiswa(${i})">Hapus</button>
        </td>
      </tr>
    `;
    tabel.innerHTML += baris;
  }
}

// Fungsi tambah data baru ke array
function tambahMahasiswa() {
  const nim = document.getElementById('nim').value.trim();
  const nama = document.getElementById('nama').value.trim();
  const jurusan = document.getElementById('jurusan').value.trim();
  const semester = document.getElementById('semester').value.trim();

  if (nim === "" || nama === "" || jurusan === "" || semester === "") {
    alert("Semua field harus diisi!");
    return;
  }

  const mahasiswaBaru = {
    nim: nim,
    nama: nama,
    jurusan: jurusan,
    semester: semester
  };

  dataMahasiswa.push(mahasiswaBaru);

  simpanLocalStorage();
  tampilkanData();
  bersihkanForm();
}

// Fungsi untuk menghapus data dari array
function hapusMahasiswa(index) {
  if (confirm("Yakin ingin menghapus data ini?")) {
    dataMahasiswa.splice(index, 1);
    simpanLocalStorage();
    tampilkanData();
  }
}

// Fungsi untuk mengisi form dengan data yang akan diedit
function editMahasiswa(index) {
  const mhs = dataMahasiswa[index];

  document.getElementById('nim').value = mhs.nim;
  document.getElementById('nama').value = mhs.nama;
  document.getElementById('jurusan').value = mhs.jurusan;
  document.getElementById('semester').value = mhs.semester;

  editIndex = index;

  document.querySelector('button[onclick="tambahMahasiswa()"]').style.display = "none";
  document.getElementById('btnUpdate').style.display = "inline-block";
  document.getElementById('btnBatal').style.display = "inline-block";
}

// Fungsi untuk menyimpan perubahan data hasil edit
function updateMahasiswa() {
  const nim = document.getElementById('nim').value.trim();
  const nama = document.getElementById('nama').value.trim();
  const jurusan = document.getElementById('jurusan').value.trim();
  const semester = document.getElementById('semester').value.trim();

  if (nim === "" || nama === "" || jurusan === "" || semester === "") {
    alert("Semua field harus diisi!");
    return;
  }

  dataMahasiswa[editIndex] = {
    nim: nim,
    nama: nama,
    jurusan: jurusan,
    semester: semester
  };

  simpanLocalStorage();
  tampilkanData();
  bersihkanForm();
  batalEdit();
}

// Fungsi membatalkan mode edit
function batalEdit() {
  editIndex = -1;
  bersihkanForm();

  document.querySelector('button[onclick="tambahMahasiswa()"]').style.display = "inline-block";
  document.getElementById('btnUpdate').style.display = "none";
  document.getElementById('btnBatal').style.display = "none";
}

// Fungsi membersihkan input form
function bersihkanForm() {
  document.getElementById('nim').value = "";
  document.getElementById('nama').value = "";
  document.getElementById('jurusan').value = "";
  document.getElementById('semester').value = "";
}

// Tampilkan data pertama kali saat halaman dibuka
tampilkanData();