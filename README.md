# Satranç Kaşifi v19

Satranç öğrenimi için Türkçe, etkileşimli eğitim uygulaması. Bu depo, kişisel aile eğitim sürümünün v19 kaynak kodudur; çok kullanıcılı okul sürümü ayrı bir projedir.

## Yerel bilgisayarda çalıştırma

Node.js 24 kurulu olmalıdır.

```bash
node scripts/restore-v19-assets.mjs
node scripts/standalone18.mjs
```

Tarayıcıda http://127.0.0.1:8181 adresini açın. İlk komut çevrimdışı Türkçe sesleri, satranç motorunu ve görselleri depodaki paketlerden doğrulayarak açar; dışarıdan indirme yapmaz. Bu yerel kullanım için npm kurulumu gerekmez. Ayrıntılar ve aileye özel sunucu ayarları: [CALISTIR.md](CALISTIR.md).

## Kontrol

```bash
node scripts/check19.mjs
```

## İçerik

Türkçe dersler, taktik alıştırmaları, sesli anlatım, açılışlar, oyun sonları, gelişim izleme ve bilgisayara karşı oyun. Eğitim içeriğinin profesyonel antrenör tarafından bağımsız doğrulandığı iddia edilmez.

Herkese açık kopyada kişiselleştirilmiş öğrenci adı ve özel Site kimliği genel ifadelerle değiştirilmiştir. Gerçek öğrenci kayıtları, aile veritabanları, hesap bilgileri ve çalışma zamanı gizli değerleri depoya dahil değildir.

Üçüncü taraf içerik ve yazılımların lisansları `public/vendor`, `vendor` ve `data/source` dizinlerindedir. Stockfish 17.1 Lite motoru GPLv3 kapsamındadır; kaynak bilgileri ve lisans metni `public/vendor/stockfish` dizinindedir.
