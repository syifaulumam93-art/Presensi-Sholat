/* =====================================================
   PRESENSI SHOLAT DZUHUR
   SMA NEGERI 15 SURABAYA

   File:
   config.js

   Fungsi:
   Menyimpan konfigurasi utama aplikasi
===================================================== */


const CONFIG = {


    /*
        URL Google Apps Script Web App

        Jika nanti Apps Script di-deploy ulang
        dan URL berubah,
        cukup ubah bagian ini.
    */

    API_URL:
    "https://script.google.com/macros/s/AKfycbzICAL_TypHuA7WaN3ojGM3hsveHWGxlhF-Hp48dTUo5znABbZiEbn1tqsdbcLnfXFGsw/exec",



    /*
        Nama aplikasi
    */

    APP_NAME:
    "Presensi Sholat Dzuhur",



    /*
        Identitas sekolah
    */

    SCHOOL_NAME:
    "SMA Negeri 15 Surabaya",



    /*
        Pengaturan Scanner

        FPS:
        Kecepatan membaca kamera

        QRBOX:
        Ukuran area scan
    */

    SCANNER_CONFIG:{


        fps:10,


        qrbox:{
            width:250,
            height:250
        }


    }


};