/* =====================================================
   PRESENSI SHOLAT DZUHUR
   SMA NEGERI 15 SURABAYA

   File:
   api.js

   Fungsi:
   Komunikasi dengan Google Apps Script API
===================================================== */



/**
 * Mencari data siswa berdasarkan Nomor_Induk
 *
 * Input:
 * nomorInduk
 *
 * Output:
 * nama siswa
 * kelas
 */
async function cariDataSiswa(nomorInduk){


    try{


        const response = await fetch(
            `${CONFIG.API_URL}?action=cariSiswa&nomor_induk=${nomorInduk}`
        );



        const result = await response.json();



        return result;



    }catch(error){


        console.error(
            "Error cari siswa:",
            error
        );



        return {

            status:false,

            message:
            "Tidak dapat terhubung ke server"

        };


    }


}







/**
 * Mengirim data presensi
 *
 * Data:
 * nomor_induk
 * nama
 * kelas
 * status
 */
async function kirimPresensi(data){


    try{


        const response = await fetch(
            CONFIG.API_URL,
            {

                method:"POST",


                body:
                JSON.stringify({

                    action:"simpanPresensi",

                    nomor_induk:
                    data.nomor_induk,


                    nama:
                    data.nama,


                    kelas:
                    data.kelas,


                    status:
                    data.status


                })

            }
        );



        const result =
        await response.json();



        return result;



    }catch(error){



        console.error(
            "Error kirim presensi:",
            error
        );



        return {

            status:false,

            message:
            "Gagal mengirim data"

        };


    }


}







/**
 * Mengecek koneksi API
 */
async function cekAPI(){


    try{


        const response =
        await fetch(CONFIG.API_URL);



        const result =
        await response.json();



        return result;



    }catch(error){



        return {

            status:false,

            message:
            "API tidak aktif"

        };


    }


}