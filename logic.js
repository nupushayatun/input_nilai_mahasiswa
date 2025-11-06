// logic.js
import { db } from "./firebase-config.js";
import {
  collection, addDoc, getDocs, deleteDoc, doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const colRef = collection(db, "nilai_mahasiswa");

/* ==========================
   1️⃣ SIMPAN DATA
========================== */
const form = document.getElementById("formNilai");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nim = document.getElementById("nim").value.trim();
    const nama = document.getElementById("nama").value.trim();
    const matkul = document.getElementById("matkul").value.trim();
    const nilai = document.getElementById("nilai").value.trim();

    if (!nim || !nama || !matkul || !nilai) {
      alert("⚠️ Semua kolom harus diisi!");
      return;
    }

    try {
      await addDoc(colRef, { nim, nama, matkul, nilai });
      alert("✅ Data berhasil disimpan ke Firebase!");
      form.reset();
    } catch (err) {
      console.error("❌ Gagal menyimpan:", err);
      alert("❌ Gagal menyimpan data: " + err.message);
    }
  });
}

/* ==========================
   2️⃣ TAMPILKAN DATA DI data.html
========================== */
const dataTabel = document.getElementById("dataTabel");
if (dataTabel) {
  async function loadData() {
    const snapshot = await getDocs(colRef);
    dataTabel.innerHTML = "";
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const id = docSnap.id;
      dataTabel.innerHTML += `
        <tr>
          <td>${data.nim}</td>
          <td>${data.nama}</td>
          <td>${data.matkul}</td>
          <td>${data.nilai}</td>
          <td><button data-id="${id}" class="hapusBtn">Hapus</button></td>
        </tr>
      `;
    });

    document.querySelectorAll(".hapusBtn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        await deleteDoc(doc(db, "nilai_mahasiswa", id));
        alert("🗑️ Data berhasil dihapus!");
        loadData();
      });
    });
  }

  loadData();
}
