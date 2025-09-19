document.addEventListener('DOMContentLoaded', () => {
    // seleksi elemen DOM
    const uploaderArea = document.getElementById('uploaderArea');
    const processingArea = document.getElementById('processingArea');
    const resultArea = document.getElementById('resultArea');
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('fileInput');
    const browseBtn = document.getElementById('browseBtn');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    const reverseToggle = document.getElementById('reverseToggle');
    const downloadBtn = document.getElementById('downloadBtn');
    const resetBtn = document.getElementById('resetBtn');

    let originalImageData = null;

    // event listener untuk tombol 'choose image'
    browseBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

    // event listener untuk drag and drop
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('drag-over');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('drag-over');
        handleFile(e.dataTransfer.files[0]);
    });

    // event listener untuk tombol kontrol
    reverseToggle.addEventListener('change', applyDuotoneFilter);
    resetBtn.addEventListener('click', resetUI);

    function handleFile(file) {
        if (file && file.type.startsWith('image/')) {
            uploaderArea.hidden = true;
            processingArea.hidden = false;
            resultArea.hidden = true;

            const reader = new FileReader();
            reader.onload = (e) => processImage(e.target.result);
            reader.readAsDataURL(file);
        } else {
            alert('Please upload a valid image file.');
        }
    }

    function processImage(src) {
        const img = new Image();
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            originalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            applyDuotoneFilter();

            processingArea.hidden = true;
            resultArea.hidden = false;
        };
        img.src = src;
    }

    // function applyDuotoneFilter() {
    //     if (!originalImageData) return;
        
    //     const processedImageData = new ImageData(
    //         new Uint8ClampedArray(originalImageData.data),
    //         originalImageData.width,
    //         originalImageData.height
    //     );
        
    //     const pixels = processedImageData.data; // Kita akan memodifikasi ini
        
    //     // qarna untuk gradien duotone
    //     const color1 = { r: 0, g: 75, b: 0 };    
    //     const color2 = { r: 255, g: 105, b: 180 };

    //     const shadowColor = reverseToggle.checked ? color2 : color1;
    //     const highlightColor = reverseToggle.checked ? color1 : color2;

    //     // faktor opasitas untuk blending
    //     // 0.7 (70% duotone, 30% warna asli)
    //     const duotoneOpacity = 0.8; 

    //     for (let i = 0; i < pixels.length; i += 4) {
    //         // dapatkan warna asli piksel sebelum diubah
    //         const originalR = originalImageData.data[i];
    //         const originalG = originalImageData.data[i + 1];
    //         const originalB = originalImageData.data[i + 2];

    //         // hitung kecerahan (luminance) piksel asli
    //         const brightness = (originalR * 0.299) + (originalG * 0.587) + (originalB * 0.114);
            
    //         // normalisasi kecerahan ke skala 0-1
    //         const t = brightness / 255; 

    //         // hitung warna duotone target untuk piksel ini
    //         const targetDuotoneR = shadowColor.r + (highlightColor.r - shadowColor.r) * t;
    //         const targetDuotoneG = shadowColor.g + (highlightColor.g - shadowColor.g) * t;
    //         const targetDuotoneB = shadowColor.b + (highlightColor.b - shadowColor.b) * t;

    //         // campurkan warna duotone dengan warna asli piksel
    //         pixels[i] = (originalR * (1 - duotoneOpacity)) + (targetDuotoneR * duotoneOpacity);     // R
    //         pixels[i + 1] = (originalG * (1 - duotoneOpacity)) + (targetDuotoneG * duotoneOpacity); // G
    //         pixels[i + 2] = (originalB * (1 - duotoneOpacity)) + (targetDuotoneB * duotoneOpacity); // B
    //     }
        
    //     ctx.putImageData(processedImageData, 0, 0); // Gunakan processedImageData
    //     downloadBtn.href = canvas.toDataURL('image/png');
    // }

function applyDuotoneFilter() {
        if (!originalImageData) return;
        
        const imageData = new ImageData(
            new Uint8ClampedArray(originalImageData.data),
            originalImageData.width,
            originalImageData.height
        );
        
        const pixels = imageData.data;
        
        const color1 = { r: 0, g: 75, b: 0 };    
        const color2 = { r: 255, g: 105, b: 180 }; 

        const shadowColor = reverseToggle.checked ? color2 : color1;
        const highlightColor = reverseToggle.checked ? color1 : color2;

        for (let i = 0; i < pixels.length; i += 4) {
            const brightness = (pixels[i] * 0.299) + (pixels[i + 1] * 0.587) + (pixels[i + 2] * 0.114);
            
            // normalisasi kecerahan ke skala 0-1
            let t = brightness / 255; 

            // terapkan kurva-s untuk meningkatkan kontras
            // Menggunakan formula easing "Smoothstep" 
            t = t * t * (3 - 2 * t);

            // interpolasi warna berdasarkan kecerahan yang sudah dikontraskan
            const newR = shadowColor.r + (highlightColor.r - shadowColor.r) * t;
            const newG = shadowColor.g + (highlightColor.g - shadowColor.g) * t;
            const newB = shadowColor.b + (highlightColor.b - shadowColor.b) * t;

            pixels[i] = newR;
            pixels[i + 1] = newG;
            pixels[i + 2] = newB;
        }
        
        ctx.putImageData(imageData, 0, 0);
        downloadBtn.href = canvas.toDataURL('image/png');
    }

    function resetUI() {
        uploaderArea.hidden = false;
        resultArea.hidden = true;
        fileInput.value = '';
        originalImageData = null;
        reverseToggle.checked = false;
    }
});