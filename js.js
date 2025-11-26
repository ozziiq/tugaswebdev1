        //  Fungsinya adalah untuk memastikan bahwa seluruh kode JavaScript di dalamnya (di dalam function) hanya akan dieksekusi setelah semua elemen HTML selesai dimuat oleh browser. 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  tahap inisiasi di JavaScript, di mana saya mengambil semua elemen HTML yang penting dari halaman Saya agar bisa dimanipulasi dan diinteraksikan 
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Kode ini adalah tahap persiapan assets (gambar) di JavaScript. Saya sedang mendefinisikan URL placeholder gambar ke dalam variabel yang mudah dipakai, sesuai dengan status kalkulator. 
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Kode ini adalah fungsi inti yang bertanggung jawab untuk mengubah tampilan visual pada elemen gambar status kalkulator Saya (<img id="statusImage">) berdasarkan hasil proses perhitungan.
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Kode ini adalah aksi reset visual pada elemen gambar status kalkulator Saya.
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Kode ini adalah fungsi inti yang dijalankan ketika user menekan tombol Clear (C) pada kalkulator. Fungsinya untuk mengatur ulang tampilan dan status kalkulator ke kondisi awal. 
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Kode ini adalah fungsi inti yang dijalankan ketika user menekan tombol DEL (Delete). Fungsinya untuk menghapus satu karakter terakhir yang ada di layar kalkulator. 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Kode ini adalah fungsi inti yang menangani input angka atau operator yang diklik oleh user. Fungsinya adalah menambahkan karakter ke layar kalkulator. 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Kode ini adalah fungsi paling krusial yang dijalankan ketika user menekan tombol Sama Dengan (=). Fungsinya adalah menghitung hasil ekspresi matematika yang ada di layar dan menangani semua kemungkinan error. 
             */
            function calculateResult() {
                //  Kode ini adalah bagian dari mekanisme Error Handling di dalam fungsi perhitungan (calculateResult()). Fungsinya adalah menangani kasus ketika user menekan tombol Sama Dengan (=) saat layar kalkulator masih kosong. 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Kode ini adalah aksi penutup setelah kalkulator mendeteksi suatu kondisi yang memerlukan reset (seperti error atau layar kosong yang tadi kita bahas). Fungsinya untuk membersihkan layar secara otomatis dan menghentikan eksekusi fungsi perhitungan. 
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Kode ini adalah logika inti yang bertanggung jawab untuk menghitung hasil dari ekspresi matematika yang diinput user di layar kalkulator, termasuk penanganan khusus untuk operasi persen. 
                    let result = eval(display.value
                        .replace(/%/g, '/100') 
                    ); 
                    
                    //  Kode ini adalah blok penanganan hasil sukses yang langsung mengikuti logika perhitungan eval(). Fungsinya adalah memastikan hasil perhitungan valid dan kemudian menampilkan hasil tersebut di layar, sambil memberikan feedback visual sukses. 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); 
						//  Kode ini adalah blok penanganan error di dalam fungsi perhitungan (calculateResult()), yang bertugas untuk membuat dan melempar error jika hasil perhitungan tidak valid (misalnya Infinity atau NaN). 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); 
					//  Kode ini adalah blok penanganan error (Error Handling) yang menangkap semua masalah yang terjadi selama fungsi perhitungan (calculateResult()) berjalan, baik error kustom (throw new Error) maupun error sintaks dari fungsi eval().
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Kode ini adalah mekanisme utama yang membuat seluruh tombol kalkulator Saya berfungsi. Fungsinya adalah memasang event listener ke setiap tombol dan mengambil nilai dari tombol yang baru saja diklik. 
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Kode ini adalah blok kontrol flow utama yang berada di dalam event listener setiap tombol. Fungsinya adalah menentukan fungsi mana yang harus dipanggil berdasarkan nilai (value) tombol yang diklik user. 
                    switch(value) {
                        case 'C':
                            //  Kode ini adalah bagian dari logika switch di dalam event listener tombol yang berfungsi untuk memanggil aksi pembersihan ketika tombol 'C' (Clear) diklik.
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Kode ini adalah aksi penutup untuk tombol 'DEL' (Delete) dan pembuka untuk tombol '=' (Sama Dengan) di dalam blok kontrol switch pada event listener Saya. 
                            deleteLastChar();
                            break;
                        case '=':
                            //  Kode ini adalah aksi penutup untuk tombol '=' (Sama Dengan) dan pembuka untuk aksi default di dalam blok kontrol switch pada event listener Saya. 
                            calculateResult();
                            break;
                        default:
                            //  Kode ini adalah blok penanganan default (input data) di dalam event listener tombol Saya. Fungsinya adalah untuk memastikan input baru dimulai di layar bersih jika hasil sebelumnya sudah ditampilkan, baru kemudian menambahkan nilai input ke layar. 
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Kode ini memasang satu event listener pada seluruh dokumen (document) untuk mendengarkan setiap kali tombol ditekan (keydown). Ini mengintegrasikan semua fungsi yang sudah kita bahas sebelumnya (clearDisplay, deleteLastChar, calculateResult) dengan keyboard.
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });