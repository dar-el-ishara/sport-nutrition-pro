# التوقيع (signing)

هذا الملف يوثّق مفتاح توقيع تطبيق «التغذية الرياضية والأداء» حتى لا يضيع إذا تغيّرت بيئة العمل.

## بيانات المفتاح

- اسم الملف: `snp-signing-keystore.jks`
- مكانه: نسخة احتياطية على درايف (نفس مجلد الـAPK):
  https://drive.google.com/file/d/175FX_XsBtG0JMS1FSmBFYbn5hvK5kseK/view
- alias: `snp`
- storepass: `snp-build-1`
- keypass: `snp-build-1`
- النوع: RSA 2048، صلاحية 9000 يوم.

## لماذا الملف نفسه ليس في هذا الريبو

الريبو عام (الموقع منشور من GitHub Pages). لو كان ملف المفتاح وكلمة سرّه هنا، أي شخص يستطيع بناء نسخة موقّعة بنفس المفتاح وتثبيتها فوق التطبيق على الموبايل كأنها تحديث. لذلك المفتاح محفوظ في درايف، وهذا الملف في الريبو يوثّق مكانه وبياناته. لو صاحب التطبيق عايز الملف جوه الريبو، يكفي رفعه في هذا المجلد.

## إعادة بناء الـAPK

المشروع في `build/`: `AndroidManifest.xml` و`res/` و`src/com/instinct/snp/MainActivity.java`، و`build.sh` يبني ويوقّع.

```bash
cd build
./build.sh <versionCode> <versionName>
```

المخرجات: `build/out/snp.apk`. الأصول (index.html و b1..b4) تُنسخ من `/tmp/pages2` إلى `assets/www` داخل السكربت.

آخر نسخة موقّعة: versionCode 48، versionName 4.8.
