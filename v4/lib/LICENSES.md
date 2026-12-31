# مكتبات مفتوحة المصدر (محلية، من غير CDN)
| الملف | المكتبة | الإصدار | الرخصة | النص |
|---|---|---|---|---|
| pdf-lib.min.js | pdf-lib | 1.17.1 | MIT | licenses/pdf-lib.txt |
| jszip.min.js | JSZip | 3.10.1 | MIT أو GPLv3 (بنستخدمها تحت MIT) | licenses/jszip.txt |
| pdf.min.js + pdf.worker.min.js | pdf.js (pdfjs-dist, legacy) | 6.2.108 | Apache-2.0 | licenses/pdfjs.txt |
| ai/ort.wasm.min.js + ai/ort-wasm-simd-threaded.* | onnxruntime-web | 1.31.1 | MIT | licenses/onnxruntime.txt و onnxruntime-ThirdPartyNotices.txt |
| ai/u2netp.onnx | نموذج U²-Net الصغير (نسخة ONNX من إصدارات مشروع rembg) | v0.0.0 | Apache-2.0 | licenses/u2net.txt |
| ocr/tesseract.min.js + ocr/worker.min.js | tesseract.js | 5.1.1 | Apache-2.0 | licenses/tesseractjs.txt |
| ocr/tesseract-core-simd-lstm.wasm.js | tesseract.js-core | 5.1.1 | Apache-2.0 | licenses/tesseractjs-core.txt |
| ocr/eng.traineddata.gz | بيانات Tesseract الإنجليزي (@tesseract.js-data/eng، 4.0.0_best_int) | 1.0.0 | Apache-2.0 | licenses/tessdata.txt |
| qpdf.js (فك قيود الملف) | qpdf 12.2.0 (WebAssembly من @neslinesli93/qpdf-wasm 0.3.1) | Apache-2.0، والغلاف ISC | licenses/qpdf.txt و qpdf-wasm.txt و qpdf-zlib-libjpeg.txt |

مدمج جوه المكتبات: pako و @pdf-lib/standard-fonts و @pdf-lib/upng و tslib، ومكونات فك الصور جوه pdf.js (ملفات licenses/pdfjs-LICENSE_*).

- qpdf: الكود وملف wasm من حزمة npm من غير تغيير، متغلفين في ملف واحد (wasm بصيغة base64).
- pdf-lib و JSZip: النسخة الرسمية من npm من غير تعديل.
- pdf.js: اتعدّل عشان يشتغل كملف عادي من file:// (شيل export، وبدّل import.meta.url، ولفّه في دالة). التعديل مكتوب في أول كل ملف.
- الخط IBM Plex Sans Arabic: رخصة OFL في ../fonts/OFL-LICENSE.txt. نفس الخط متحوّل لـ TTF جوه ../editor-fonts.js علشان محرر الصفحة.
- أداة «استخراج النص و OCR» القديمة لسه بتحمّل من فولدر v2 (مش داخل الحزمة). «ترتيب بالأرقام» بيستخدم النسخة اللي في lib/ocr.
