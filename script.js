let data = JSON.parse(localStorage.getItem("data")) || [];

function formatRupiah(angka) {
  return Number(angka).toLocaleString("id-ID");
}

function tambahData() {
  let tanggal = document.getElementById("tanggal").value;
  let nama = document.getElementById("nama").value;
  let jumlah = document.getElementById("jumlah").value;
  let tipe = document.getElementById("tipe").value;

  if (tanggal === "" || nama === "" || jumlah === "") {
    alert("Isi dulu!");
    return;
  }

  data.push({
    tanggal: tanggal,
    nama: nama,
    jumlah: Number(jumlah),
    tipe: tipe
  });

  localStorage.setItem("data", JSON.stringify(data));

  document.getElementById("tanggal").value = "";
  document.getElementById("nama").value = "";
  document.getElementById("jumlah").value = "";

  tampilkan();
}

function tampilkan() {
  let listMasuk = document.getElementById("listMasuk");
  let listKeluar = document.getElementById("listKeluar");
  let saldo = 0;

  listMasuk.innerHTML = "";
  listKeluar.innerHTML = "";

  data.forEach((item, index) => {
    let li = document.createElement("li");

    if (item.tipe === "masuk") {
      saldo += item.jumlah;
      li.innerHTML = `
        <div>
          ${item.nama} - Rp ${formatRupiah(item.jumlah)}
          <br><small>${formatTanggal(item.tanggal)}</small>
        </div>
        <button onclick="hapusData(${index})"></button>
      `;
      listMasuk.appendChild(li);
    } else {
      saldo -= item.jumlah;
      li.innerHTML = `
        <div>
          ${item.nama} - Rp ${formatRupiah(item.jumlah)}
          <br><small>${formatTanggal(item.tanggal)}</small>
        </div>
        <button onclick="hapusData(${index})">x</button>
      `;
      listKeluar.appendChild(li);
    }
  });

  document.getElementById("saldo").innerText =
    "Saldo: Rp " + formatRupiah(saldo);
}

// format tanggal jadi lebih bagus
function formatTanggal(tgl) {
  let date = new Date(tgl);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// auto isi tanggal hari ini
document.getElementById("tanggal").valueAsDate = new Date();

// TAMPILKAN SAAT PERTAMA
tampilkan();

function hapusData(index) {
  data.splice(index, 1);
  localStorage.setItem("data", JSON.stringify(data));
  tampilkan();
}