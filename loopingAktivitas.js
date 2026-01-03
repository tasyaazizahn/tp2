for (let i = 1; i <= 20; i++) {
    let aktivitas;

    if (i % 3 === 0) {
        //  kelipatan 3
        if (i % 2 === 0) {
            aktivitas = "Mendapatkan Sertifikat";
        } else {
            aktivitas = "Mengikuti Uji Kompetensi";
        }
    } else {
        // bukan kelipatan 3
        if (i % 2 === 0) {
            aktivitas = "Mengikuti pelatihan";
        } else {
            aktivitas = "Apel pagi";
        }
    }

    console.log(i + " - " + aktivitas);
}