/* =====================================================
   PRESENSI SHOLAT DZUHUR
   SMA NEGERI 15 SURABAYA

   File:
   scanner.js

   Fungsi:
   Mengatur QR Code Scanner
===================================================== */



let html5QrCode;



let scannerAktif = false;





/**
 * Memulai Scanner QR
 */
function mulaiScanner(){



    if(scannerAktif){

        return;

    }



    html5QrCode =
    new Html5Qrcode("reader");



    const config =
    CONFIG.SCANNER_CONFIG;



    html5QrCode.start(

        {
            facingMode:"environment"
        },


        config,


        qrBerhasil,


        qrError


    )
    .then(()=>{


        scannerAktif=true;


        console.log(
            "Scanner aktif"
        );


    })


    .catch(error=>{


        console.error(
            "Scanner gagal:",
            error
        );


        tampilkanToast(
            "Kamera tidak dapat digunakan"
        );


    });



}






/**
 * Saat QR berhasil dibaca
 */
async function qrBerhasil(
    decodedText
){



    console.log(
        "QR:",
        decodedText
    );



    // hentikan scanner sementara

    await berhentiScanner();




    // bunyi notifikasi

    bunyiScan();




    // get data siswa

    const data =
    await cariDataSiswa(
        decodedText
    );



    if(data.status){



        tampilkanDataSiswa(
            data
        );



    }else{



        tampilkanToast(
            data.message
        );



        mulaiScanner();


    }


}







/**
 * Jika QR gagal dibaca
 *
 * normal terjadi saat kamera mencari QR
 */
function qrError(error){

    // tidak perlu ditampilkan

}







/**
 * Menghentikan scanner sementara
 */
async function berhentiScanner(){


    if(
        html5QrCode &&
        scannerAktif
    ){


        await html5QrCode.stop();


        scannerAktif=false;


    }


}







/**
 * Suara beep saat scan berhasil
 */
function bunyiScan(){



    const audio =
    new Audio(
        "assets/beep.mp3"
    );



    audio.play()
    .catch(()=>{});



}
