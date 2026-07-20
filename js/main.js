/* =====================================================
   PRESENSI SHOLAT DZUHUR
   SMA NEGERI 15 SURABAYA

   File:
   main.js

   Fungsi:
   Mengatur alur utama aplikasi
===================================================== */



let siswaAktif = null;





/**
 * Saat halaman selesai dimuat
 */
document.addEventListener(
    "DOMContentLoaded",
    function(){

        mulaiScanner();


        aturStatusPresensi();


        document
        .getElementById("btnSimpan")
        .addEventListener(
            "click",
            simpanDataPresensi
        );


    }
);







/**
 * Menampilkan data siswa
 * setelah QR berhasil
 */
function tampilkanDataSiswa(data){



    siswaAktif = data;



    document
    .getElementById("nomorInduk")
    .value =
    data.nomor_induk;



    document
    .getElementById("namaSiswa")
    .value =
    data.nama;



    document
    .getElementById("kelasSiswa")
    .value =
    data.kelas;



}







/**
 * Mengatur pilihan status
 */
function aturStatusPresensi(){



    const radios =
    document.querySelectorAll(
        'input[name="status"]'
    );



    radios.forEach(
        radio=>{


            radio.addEventListener(
                "change",
                function(){


                    const container =
                    document.getElementById(
                        "halanganContainer"
                    );



                    if(
                        this.value ===
                        "Berhalangan"
                    ){


                        container.classList
                        .remove(
                            "hidden"
                        );


                    }else{


                        container.classList
                        .add(
                            "hidden"
                        );


                    }


                }
            );


        }
    );


}







/**
 * Simpan Presensi
 */
async function simpanDataPresensi(){



    if(!siswaAktif){


        tampilkanToast(
            "Silakan scan QR siswa terlebih dahulu"
        );


        return;


    }





    const status =
    document.querySelector(
        'input[name="status"]:checked'
    ).value;





    let statusFinal =
    status;





    // Jika berhalangan

    if(
        status === "Berhalangan"
    ){



        const alasan =
        document.querySelector(
            'input[name="halangan"]:checked'
        );



        if(!alasan){


            tampilkanToast(
                "Pilih alasan berhalangan"
            );


            return;


        }



        statusFinal =
        alasan.value;


    }







    tampilkanLoading(true);





    const hasil =
    await kirimPresensi({

        nomor_induk:
        siswaAktif.nomor_induk,


        nama:
        siswaAktif.nama,


        kelas:
        siswaAktif.kelas,


        status:
        statusFinal


    });







    tampilkanLoading(false);





    if(hasil.status){



        tampilkanToast(
            "Presensi berhasil disimpan"
        );



        resetForm();



        setTimeout(
            function(){

                mulaiScanner();

            },
            1500
        );



    }else{



        tampilkanToast(
            hasil.message
        );



        mulaiScanner();


    }



}









/**
 * Reset setelah berhasil
 */
function resetForm(){



    siswaAktif=null;



    document
    .getElementById(
        "nomorInduk"
    )
    .value="";



    document
    .getElementById(
        "namaSiswa"
    )
    .value="";



    document
    .getElementById(
        "kelasSiswa"
    )
    .value="";



    document
    .querySelector(
        'input[value="Hadir"]'
    )
    .checked=true;



    document
    .getElementById(
        "halanganContainer"
    )
    .classList
    .add(
        "hidden"
    );


}








/**
 * Loading
 */
function tampilkanLoading(status){



    const loading =
    document.getElementById(
        "loading"
    );



    if(status){


        loading.classList
        .remove(
            "hidden"
        );


    }else{


        loading.classList
        .add(
            "hidden"
        );


    }


}







/**
 * Toast Notification
 */
function tampilkanToast(
    pesan
){



    const toast =
    document.getElementById(
        "toast"
    );



    const text =
    document.getElementById(
        "toastMessage"
    );



    text.innerHTML =
    pesan;



    toast.classList
    .add(
        "show"
    );



    setTimeout(
        function(){


            toast.classList
            .remove(
                "show"
            );


        },
        3000
    );


}