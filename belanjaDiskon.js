// harga barang elektronik
let headset = 225000;
let mouse = 150000;
let keyboard = 350000;
let totalBelanja = headset + mouse + keyboard;
let pembayaran = 800000;

// kreteria diskon yang diberikan
if (totalBelanja < 250000) {
    console.log(diskon = 0);
} else if (totalBelanja >= 250000 && totalBelanja <= 499999) {
    console.log(diskon = 0.05);
} else if (totalBelanja >= 500000 && totalBelanja <= 799999) {
    console.log(diskon = 0.1);
} else {
    console.log(diskon = 0.15);
}

// rincian pembelian
console.log("========== Rincian Pembelian ==========");
console.log("Headset = Rp. ", headset);
console.log("Mouse = Rp. ", mouse);
console.log("Keyboard = Rp. ", keyboard);
console.log("Total Belanja = Rp. ", totalBelanja);
console.log("Diskon = ", diskon ,"%");

let setelahDiskon = totalBelanja * diskon;
let totalSetelahDiskon = totalBelanja - setelahDiskon;
console.log("Total Setelah Diskon = Rp. ", totalSetelahDiskon);
console.log("Pembayaran = Rp. ", pembayaran);

let kembalian = pembayaran - totalSetelahDiskon;
console.log("Kembalian = Rp. ", kembalian);