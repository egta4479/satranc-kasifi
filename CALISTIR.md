# Satranç Kaşifi 19

## Aile bilgisayarında çalıştırma

Depoyu ilk indirirken proje dizininde `node scripts/restore-v19-assets.mjs` ile sesleri ve motoru açın. Node.js 24 ile proje dizininde `node scripts/standalone18.mjs` çalıştırın. Tarayıcıda http://127.0.0.1:8181 adresini açın. Paket kurulumu gerekmez. Sunucu yalnızca kendi bilgisayarınızı dinler. Yerel kullanımda aynı bilgisayardaki diğer kullanıcılar uygulamaya erişebilir. İsterseniz FAMILY_PASSWORD ortam değişkenine parola atayabilirsiniz. Kullanıcı adı aile.

## Ayrı bir sunucuda

Bu sürüm tek aile içindir. Herkese açık üyelik sistemi yoktur. HTTPS sağlayan bir ters vekil sunucuyu aynı makinedeki 127.0.0.1:8181 adresine yönlendirin. SITE_ORIGIN değerine sondaki eğik çizgi olmadan tam HTTPS adresinizi girin. FAMILY_PASSWORD için en az 16 karakterlik rastgele bir ASCII parolası belirleyin. HTTP Basic yetkilendirme ve Origin başlıklarını iletin. DB_PATH için kalıcı, dışarıya kapalı bir dizinde yazılabilir dosya yolu seçin. Gizli değerleri kaynak koduna eklemeyin.

## Kayıtlar

Hesap eşitlemesi ve aile yedeği ayrı seçeneklerdir. İkisi de varsayılan olarak kapalıdır. Bağımsız sunucuda etkinleştirildiğinde kayıtlar proje dizinindeki aile.sqlite dosyasına veya DB_PATH ile belirlenen konuma yazılır. Sunucuyu kapatıp dosyayı güvenli bir yerde yedekleyin. Her yedek türü için bir güncel kopya saklanır. Alan adı değişince tarayıcı verileri otomatik taşınmaz. Sites hesabının veritabanı ile bağımsız sunucu birbirine bağlı değildir. Kişisel sesler yalnızca ilk cihazın tarayıcısında kalır.

## Kontroller

`node scripts/check19.mjs` ile testleri çalıştırın. Yeni statik dosyalar eklediğinizde `node scripts/pack12.mjs` ile çevrimdışı listeyi yenileyin. Dağıtımda public/vendor altındaki lisansları ve Stockfish kaynak bilgilerini koruyun.
