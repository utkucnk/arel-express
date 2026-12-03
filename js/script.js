/* AREL EXPRESS — Ana JavaScript Dosyası */

document.addEventListener('DOMContentLoaded', function() {

  var currentLang = 'tr';

  // Çok dilli metin sözlüğü (Türkçe, İngilizce, Japonca)
  var i18n = {
    tr: {
      'page.title': 'AREL EXPRESS — Uluslararası Kargo ve Lojistik Hizmetleri',
      'page.title.about': 'Hakkımızda — AREL EXPRESS',
      'page.title.quote': 'Fiyat Teklifi ve Hizmetler — AREL EXPRESS',
      'page.title.contact': 'İletişim — AREL EXPRESS',
      'nav.home': 'Ana Sayfa', 'nav.about': 'Hakkımızda', 'nav.quote': 'Fiyat Teklifi',
      'nav.contact': 'İletişim', 'nav.track': 'Kargo Takip', 'nav.signin': 'Giriş Yap',
      'nav.register': 'Hesap Oluştur', 'nav.logout': 'Çıkış Yap', 'nav.getquote': 'Fiyat Teklifi Al',
      'hero.title': 'Sadece Paket Değil, Güven Taşıyoruz.',
      'hero.desc': 'İşinizi sınırların ötesine taşımak için geliştirilmiş yeni nesil lojistik çözümleri. Şehir içi ekspres dağıtımdan kıtalararası sevkiyata kadar tüm dünyayı birbirine bağlıyoruz.',
      'hero.btn.track': 'Gönderinizi Takip Edin', 'hero.btn.about': 'Hakkımızda',
      'tracking.title': 'Gönderinizi Takip Edin',
      'tracking.hint': 'Nerede olursanız olun, anlık kargo durumu güncellemeleri.',
      'tracking.placeholder': 'Takip numaranızı giriniz (örn: ARL20261120482)',
      'tracking.btn': 'Kargoyu Takip Et',
      'tracking.example.prefix': 'Örnek demo numarası:', 'tracking.example.or': 'veya',
      'stat.packages': 'Teslim Edilen Paket', 'stat.countries': 'Hizmet Verilen Ülke',
      'stat.ontime': 'Zamanında Teslimat', 'stat.experience': 'Yıllık Güven ve Deneyim',
      'home.services.label': 'LOJİSTİK ÇÖZÜMLERİMİZ',
      'home.services.title': 'Her İhtiyaca Uygun Taşıma Modelleri.',
      'home.services.desc': 'Hava kargodan karayolu taşımacılığına, ağır yük lojistiğinden kurumsal depolamaya kadar uçtan uca hizmet sunuyoruz.',
      'svc.express.title': 'Ekspres Hava Kargo',
      'svc.express.desc': 'Acil uluslararası gönderileriniz için 24–72 saat içinde öncelikli gümrükleme ve kapıdan kapıya teslimat.',
      'svc.economy.title': 'Ekonomik Karayolu',
      'svc.economy.desc': 'Avrupa ve çevre bölgelere düzenli tarifeli seferlerle maliyet avantajlı ve güvenli karayolu taşımacılığı.',
      'svc.freight.title': 'Ağır Yük & Konteyner',
      'svc.freight.desc': 'Endüstriyel sevkiyatlar ve paletli yükler için FCL/LCL deniz yolu ve özel proje taşımacılığı.',
      'svc.business.title': 'Kurumsal Depolama',
      'svc.business.desc': 'Akıllı envanter yönetimi, sipariş hazırlama ve bölgesel dağıtım merkezleriyle kesintisiz tedarik zinciri.',
      'svc.cta': 'Teklif Hesapla \u2192',
      'about.hero.label': 'HAKKIMIZDA',
      'about.hero.title': 'Kurumsal Lojistikte 15+ Yıllık Güven ve Teknoloji.',
      'about.hero.desc': '2011 yılında İstanbul\'da kurulan AREL EXPRESS, bugün Avrupa, Asya ve Amerika hattında 120\'den fazla ülkeye kesintisiz hava, kara ve deniz taşımacılığı sunan global bir lojistik markasıdır.',
      'about.values.label': 'DEĞERLERİMİZ VE YAKLAŞIMIMIZ',
      'about.values.title': 'Her Gönderide Şeffaflık ve Dakiklik.',
      'about.values.desc': 'Dijital takip altyapımız, gümrük uzmanlığımız ve sürdürülebilir filo ağımız ile müşterilerimize öngörülebilir teslimat deneyimi sağlıyoruz.',
      'about.v1.title': 'Misyonumuz',
      'about.v1.desc': 'KOBİ\'lerden uluslararası markalara kadar her ölçekteki işletmenin sınır ötesi ticaretini hızlı, sigortalı ve izlenebilir lojistik süreçleriyle kolaylaştırmak.',
      'about.v2.title': 'Vizyonumuz',
      'about.v2.desc': 'Karbon nötr taşıma rotaları ve yapay zeka destekli rota optimizasyonu ile Avrasya\'nın en güvenilir ve çevre dostu lojistik köprüsü olmak.',
      'about.v3.title': 'Kalite ve Güvenlik',
      'about.v3.desc': 'ISO 9001 ve IATA sertifikalı operasyon merkezlerimizde tüm gönderiler barkodlu izleme ve kapsamlı taşıma sigortası güvencesi altındadır.',
      'network.label': 'KÜRESEL VARLIĞIMIZ', 'network.title': 'Sınırların Ötesinde, Kesintisiz Bağlantı.',
      'network.desc': 'Lojistik ağımız altı kıtayı kapsayarak küresel ticaretin kalbi olan merkezleri hızlı, güvenilir ve sürdürülebilir rotalarla birbirine bağlar.',
      'network.c1.text': 'Global Dağıtım Merkezi', 'network.c1.sub': 'Avrupa, Asya ve Amerika genelinde',
      'network.c2.text': 'Ana Ticaret Rotası', 'network.c2.sub': 'Günlük tarifeli doğrudan sevkiyat',
      'network.c3.text': 'Kıta Kapsamı', 'network.c3.sub': '120+ ülkede kapıdan kapıya teslim',
      'network.c4.text': 'Kesintisiz Operasyon', 'network.c4.sub': 'Gerçek zamanlı filo ve transit takibi',
      'quotePage.hero.label': 'FİYAT TEKLİFİ VE HİZMETLER',
      'quotePage.hero.title': 'Şeffaf Navlun Hesaplama ve Size Özel Lojistik Çözümleri.',
      'quotePage.hero.desc': 'Gönderiniz için en uygun taşıma modelini seçin, tahmini maliyetinizi saniyeler içinde hesaplayın ve uzman ekibimizden kurumsal teklif alın.',
      'quotePage.svc.label': 'TAŞIMA MODELLERİMİZ',
      'quotePage.svc.title': 'Hizmet Türünü Seçerek Hesaplamaya Başlayın',
      'quotePage.svc.desc': 'Aşağıdaki kartlardan birine tıklayarak teklif formunda ilgili hizmeti otomatik seçebilirsiniz.',
      'quotePage.c1.desc': '1–3 iş günü teslimat süresi ile yüksek öncelikli belgeler ve ticari paketler için en hızlı çözüm.',
      'quotePage.c1.rate': 'Baz: €28 + €12 / kg',
      'quotePage.c2.desc': '4–7 iş günü içinde Avrupa ve Orta Doğu hatlarında bütçe dostu, düzenli tarifeli kara taşımacılığı.',
      'quotePage.c2.rate': 'Baz: €18 + €6 / kg',
      'quotePage.c3.desc': 'Yüksek hacimli paletli ürünler ve tam/parsiyel konteynerler için deniz ve intermodal taşımacılık.',
      'quotePage.c3.rate': 'Baz: €85 + €4 / kg',
      'quotePage.c4.desc': 'E-ticaret ve B2B firmalar için akıllı stok yönetimi, paketleme ve bölgesel mikro dağıtım.',
      'quotePage.c4.rate': 'Baz: €45 + €8 / kg',
      'quotePage.form.title': 'Anında Fiyat Teklifi Hesapla',
      'quotePage.form.subtitle': 'Tüm alanları doldurarak rotanız için tahmini navlun tutarını hemen görüntüleyin.',
      'quotePage.why.title': 'Neden AREL EXPRESS?',
      'quotePage.why.1': '• 120+ ülkeye doğrudan ve sigortalı teslimat',
      'quotePage.why.2': '• Gümrük müşavirliği ve evrak ön kontrol desteği',
      'quotePage.why.3': '• Düzenli gönderilerde %25\'e varan kurumsal indirim',
      'quotePage.why.4': '• 7/24 canlı gönderi takibi ve SMS/e-posta bildirimi',
      'quotePage.bulk.title': 'Özel Proje veya Toplu Sevkiyat mı?',
      'quotePage.bulk.desc': '500 kg üzeri yüklemeler için özel navlun anlaşmaları sunuyoruz.',
      'contactPage.hero.label': 'İLETİŞİM VE DESTEK',
      'contactPage.hero.title': 'Size Yardımcı Olmak İçin Buradayız.',
      'contactPage.hero.desc': 'Gönderi takibi, hasar ve sigorta talepleri veya kurumsal lojistik iş birlikleri hakkında tüm sorularınız için destek ekibimize ulaşın.',
      'contactPage.form.title': 'Bize Mesaj Gönderin',
      'contactPage.form.subtitle': 'Formu doldurduğunuzda ilgili operasyon birimimiz en geç 2 iş saati içinde dönüş yapar.',
      'contactPage.f.name': 'Adınız Soyadınız',
      'contactPage.f.name.ph': 'Örn: Zeynep Kaya',
      'contactPage.f.email.ph': 'zeynep@ornek.com',
      'contactPage.f.subject': 'Konu',
      'contactPage.sub.tracking': 'Gönderi Takibi & Teslimat Durumu',
      'contactPage.sub.corporate': 'Kurumsal Anlaşma & Fiyatlandırma',
      'contactPage.sub.insurance': 'Hasar & Sigorta Talebi',
      'contactPage.sub.other': 'Genel Bilgi',
      'contactPage.f.msg': 'Mesajınız',
      'contactPage.f.msg.ph': 'Varsa takip numaranız ile birlikte detayları yazınız (en az 10 karakter)...',
      'contactPage.f.submit': 'Mesajı Gönder',
      'contactPage.ist.title': 'İstanbul Genel Merkez',
      'contactPage.ist.hours': 'Hafta içi 08:30 – 19:00 | Cumartesi 09:00 – 15:00',
      'contactPage.ber.title': 'Berlin Avrupa Operasyon Merkezi',
      'contactPage.ber.hours': '7/24 Aktif Transfer ve Gümrük Koordinasyonu',
      'common.address': 'Adres:', 'common.phone': 'Telefon:', 'common.email': 'E-posta:', 'common.hours': 'Çalışma Saatleri:',
      'cta.title': 'Yeni Bir Gönderi Başlatmaya Hazır mısınız?',
      'cta.desc': 'Güvenebileceğiniz güçlü ve kurumsal bir lojistik ortağı ile süreçlerinizi kolaylaştırın.',
      'cta.btn.quote': 'Fiyat Teklifi Alın', 'cta.btn.track': 'Kargo Takibi Yapın', 'cta.btn.contact': 'Bize Ulaşın',
      'footer.desc': '2011 yılından bu yana 120\'den fazla ülkede kurumsal işletmelere ve bireylere güvenilir, yenilikçi ve zamanında teslimat çözümleri sunan uluslararası lojistik partneriniz.',
      'footer.col1.title': 'Hızlı Bağlantılar', 'footer.col2.title': 'Lojistik Hizmetleri',
      'footer.col3.title': 'Müşteri Hizmetleri', 'footer.col4.title': 'İletişim',
      'footer.col1.links': ['Ana Sayfa','Hakkımızda','Fiyat Teklifi','Kargo Takip','İletişim'],
      'footer.col2.links': ['Ekspres Teslimat','Uluslararası Taşımacılık','Kurumsal Lojistik','Hava ve Deniz Kargo','Depolama ve Dağıtım'],
      'footer.col3.links': ['Kargo Takip','Fiyat Hesaplama','Yardım ve Destek','Hasar ve Sigorta','Hizmet Şartları'],
      'footer.copyright': '© 2026 AREL EXPRESS Lojistik A.Ş. Tüm hakları saklıdır.',
      'modal.tracking.label': 'GÖNDERİ TAKİBİ', 'modal.tracking.title': 'Kargo Takip Detayları',
      'modal.tracking.note': 'Bu bilgiler tanıtım ve önizleme amacıyla örnek veri olarak oluşturulmuştur.',
      'modal.quote.title': 'Lojistik Fiyat Teklifi',
      'modal.quote.note': 'Hesaplanan tutarlar tahmini navlun ve taşıma ücretleridir. Kesin teklif için temsilcimiz iletişime geçecektir.',
      'quote.f.name': 'Adınız Soyadınız / Şirket Unvanı', 'quote.f.email': 'E-posta Adresi',
      'quote.f.origin': 'Çıkış Noktası (Şehir / Ülke)', 'quote.f.dest': 'Varış Noktası (Şehir / Ülke)',
      'quote.f.service': 'Hizmet Türü', 'quote.f.weight': 'Tahmini Ağırlık (kg)',
      'quote.f.name.ph': 'Örn: Ahmet Yılmaz', 'quote.f.email.ph': 'ahmet@sirketiniz.com',
      'quote.f.origin.ph': 'Örn: İstanbul, Türkiye', 'quote.f.dest.ph': 'Örn: Berlin, Almanya',
      'quote.f.weight.ph': 'Örn: 5', 'quote.f.submit': 'Teklifi Hesapla & Gönder',
      'quote.service.express': 'Uluslararası Ekspres Hava Kargo',
      'quote.service.economy': 'Ekonomik Karayolu Taşımacılığı',
      'quote.service.freight': 'Ağır Yük ve Konteyner Taşımacılığı',
      'quote.service.business': 'Kurumsal Depolama ve Tedarik Zinciri',
      'quote.res.label': 'Tahmini Tutar:',
      'quote.res.summary': '{origin} \u2192 {dest} rotasında, {weight} kg yük için {service} tarifesi hesaplanmıştır.',
      'quote.res.note': 'Talebiniz müşteri temsilcimize iletilmiştir. Özel kurumsal indirimleriniz için 15 dakika içinde aranacaksınız.',
      'modal.login.title': 'Giriş Yap',
      'login.f.email': 'E-posta Adresi', 'login.f.password': 'Şifre',
      'login.f.email.ph': 'ornek@email.com', 'login.f.password.ph': 'Şifrenizi girin',
      'login.f.remember': 'Beni hatırla', 'login.f.forgot': 'Şifremi unuttum',
      'login.f.submit': 'Giriş Yap', 'login.f.switch': 'Hesabınız yok mu?',
      'login.f.switch.link': 'Hesap Oluştur',
      'modal.register.title': 'Hesap Oluştur',
      'register.f.name': 'Ad Soyad', 'register.f.email': 'E-posta Adresi',
      'register.f.phone': 'Telefon', 'register.f.company': 'Şirket (Opsiyonel)',
      'register.f.password': 'Şifre', 'register.f.password2': 'Şifre Tekrar',
      'register.f.name.ph': 'Ahmet Yılmaz', 'register.f.email.ph': 'ornek@email.com',
      'register.f.phone.ph': '+90 5XX XXX XX XX', 'register.f.company.ph': 'Şirket unvanı',
      'register.f.password.ph': 'En az 8 karakter', 'register.f.password2.ph': 'Şifrenizi tekrar girin',
      'register.f.terms.html': '<a href="hakkimizda.html">Kullanım koşullarını</a> kabul ediyorum',
      'register.f.submit': 'Hesap Oluştur',
      'register.f.switch': 'Zaten hesabınız var mı?', 'register.f.switch.link': 'Giriş Yap',
      'track.origin': 'Çıkış Noktası', 'track.destination': 'Varış Noktası',
      'track.service': 'Hizmet Türü', 'track.weight': 'Toplam Ağırlık',
      'track.estDelivery': 'Tahmini Teslimat', 'track.currentLoc': 'Anlık Konum',
      'track.history': 'Gönderi Hareket Geçmişi', 'track.pending': 'Beklemede',
      'track.err.empty': 'Lütfen geçerli bir takip numarası giriniz.',
      'track.err.notfound': '<strong>{num}</strong> numaralı gönderi bulunamadı. Lütfen numarayı kontrol edip tekrar deneyiniz.<br><br>Test etmek için örnek demo takip numarası: <strong>ARL20261120482</strong> veya <strong>ARL20261118776</strong>',
      'err.nameMin': 'Ad soyad / şirket unvanı en az 2 karakter olmalıdır.',
      'err.emailInvalid': 'Geçerli bir e-posta adresi giriniz.',
      'err.originEmpty': 'Çıkış noktası boş bırakılamaz.',
      'err.destEmpty': 'Varış noktası boş bırakılamaz.',
      'err.weightInvalid': 'Tahmini ağırlık 0’dan büyük bir sayı olmalıdır.',
      'err.loginPass': 'Şifre en az 8 karakter olmalıdır.',
      'err.regPass': 'Şifre en az 8 karakter olmalıdır.',
      'err.regPassMatch': 'Şifreler birbiriyle eşleşmiyor.',
      'err.regTerms': 'Kullanım koşullarını onaylamanız gerekir.',
      'err.phoneInvalid': 'Geçerli bir telefon numarası giriniz.',
      'err.emailExists': 'Bu e-posta adresiyle zaten kayıtlı bir hesap bulunuyor.',
      'err.userNotFound': 'Bu e-posta adresiyle kayıtlı hesap bulunamadı. Lütfen önce hesap oluşturun.',
      'err.wrongPassword': 'Girdiğiniz şifre hatalı. Lütfen tekrar deneyin.',
      'err.contactMsg': 'Mesajınız en az 10 karakter olmalıdır.',
      'ok.login': 'Giriş başarılı! Hoş geldiniz, {name}.',
      'ok.register': 'Hesabınız oluşturuldu, {name}! Şimdi giriş yapabilirsiniz.',
      'ok.contact': 'Teşekkürler {name}! Mesajınız destek ekibimize iletildi; en geç 2 iş saati içinde dönüş yapılacaktır.',
      'fx.currency.label': 'Para Birimi',
      'fx.btn.refresh': 'API\'den Yenile',
      'fx.auto.on': 'Oto: {sec} sn',
      'fx.auto.off': 'Oto: Kapalı',
      'fx.auto.fetching': 'Güncelleniyor...',
      'fx.source.note': 'Canlı döviz verileri açık döviz API\'sinden (fetch) 5 saniyede bir güncellenmektedir.',
      'fx.status.loading': 'Döviz API\'sinden güncel kurlar alınıyor...',
      'fx.status.error': 'Döviz API\'sine bağlanılamadı (çevrimdışı veya sunucu hatası). Teklifler varsayılan EUR tarifesi üzerinden hesaplanmaktadır.',
      'fx.status.staleError': 'Anlık kur yenilenemedi; son alınan kur kullanılıyor. 5 sn sonra tekrar denenecek...',
      'fx.meta.apiDate': 'Kur Tarihi: {date}',
      'fx.meta.lastUpdate': 'Son Güncelleme: {time}',
      'fx.card.rate': 'Baz: {base} + {perKg} / kg',
      'fx.quote.eurEquiv': 'Baz tarife karşılığı: €{eur}',
      'fx.quote.fallbackNote': 'Canlı kur alınamadığı için tutar EUR cinsinden gösterilmektedir.'
    },
    en: {
      'page.title': 'AREL EXPRESS — International Courier & Logistics Services',
      'page.title.about': 'About Us — AREL EXPRESS',
      'page.title.quote': 'Price Quote & Services — AREL EXPRESS',
      'page.title.contact': 'Contact — AREL EXPRESS',
      'nav.home': 'Home', 'nav.about': 'About', 'nav.quote': 'Price Quote',
      'nav.contact': 'Contact', 'nav.track': 'Track Cargo', 'nav.signin': 'Sign In',
      'nav.register': 'Register', 'nav.logout': 'Sign Out', 'nav.getquote': 'Get a Quote',
      'hero.title': 'Not Just Packages, We Carry Trust.',
      'hero.desc': 'Next-generation logistics solutions designed to take your business beyond borders. From city express delivery to intercontinental shipments, we connect the whole world.',
      'hero.btn.track': 'Track Your Shipment', 'hero.btn.about': 'About Us',
      'tracking.title': 'Track Your Shipment',
      'tracking.hint': 'Wherever you are, get real-time cargo status updates.',
      'tracking.placeholder': 'Enter tracking number (e.g. ARL20261120482)',
      'tracking.btn': 'Track Cargo',
      'tracking.example.prefix': 'Demo tracking number:', 'tracking.example.or': 'or',
      'stat.packages': 'Packages Delivered', 'stat.countries': 'Countries Served',
      'stat.ontime': 'On-Time Delivery', 'stat.experience': 'Years of Trust & Experience',
      'home.services.label': 'OUR LOGISTICS SOLUTIONS',
      'home.services.title': 'Shipping Modes Tailored to Every Need.',
      'home.services.desc': 'From air express to road freight, heavy cargo and corporate warehousing, we deliver end-to-end logistics.',
      'svc.express.title': 'Express Air Freight',
      'svc.express.desc': 'Priority customs clearance and door-to-door delivery in 24–72 hours for urgent international shipments.',
      'svc.economy.title': 'Economy Road Freight',
      'svc.economy.desc': 'Cost-effective scheduled road transport across Europe and neighboring regions with full reliability.',
      'svc.freight.title': 'Heavy Cargo & Container',
      'svc.freight.desc': 'FCL/LCL sea freight and specialized project logistics for industrial shipments and palletized loads.',
      'svc.business.title': 'Corporate Warehousing',
      'svc.business.desc': 'Smart inventory management, order fulfillment and regional distribution hubs for seamless supply chains.',
      'svc.cta': 'Calculate Quote \u2192',
      'about.hero.label': 'ABOUT US',
      'about.hero.title': '15+ Years of Trust and Technology in Corporate Logistics.',
      'about.hero.desc': 'Founded in Istanbul in 2011, AREL EXPRESS is a global logistics brand providing seamless air, road and sea freight to 120+ countries across Europe, Asia and the Americas.',
      'about.values.label': 'OUR VALUES & APPROACH',
      'about.values.title': 'Transparency and Punctuality in Every Shipment.',
      'about.values.desc': 'We provide predictable delivery experiences backed by digital tracking, customs expertise and a sustainable fleet.',
      'about.v1.title': 'Our Mission',
      'about.v1.desc': 'To simplify cross-border trade for businesses of all sizes through fast, insured and fully traceable logistics operations.',
      'about.v2.title': 'Our Vision',
      'about.v2.desc': 'To become Eurasia\'s most trusted and eco-friendly logistics bridge with carbon-neutral corridors and smart route optimization.',
      'about.v3.title': 'Quality & Security',
      'about.v3.desc': 'In our ISO 9001 and IATA certified hubs, every shipment is protected by barcode tracking and comprehensive cargo insurance.',
      'network.label': 'OUR GLOBAL PRESENCE', 'network.title': 'Beyond Borders, Seamless Connection.',
      'network.desc': 'Our logistics network spanning six continents connects the hubs at the heart of global trade with fast, reliable and sustainable routes.',
      'network.c1.text': 'Global Distribution Centers', 'network.c1.sub': 'Across Europe, Asia and the Americas',
      'network.c2.text': 'Main Trade Routes', 'network.c2.sub': 'Daily scheduled direct shipments',
      'network.c3.text': 'Continental Coverage', 'network.c3.sub': 'Door-to-door delivery in 120+ countries',
      'network.c4.text': '24/7 Operation', 'network.c4.sub': 'Real-time fleet and transit tracking',
      'quotePage.hero.label': 'PRICE QUOTE & SERVICES',
      'quotePage.hero.title': 'Transparent Freight Calculation & Custom Logistics Solutions.',
      'quotePage.hero.desc': 'Choose the best shipping mode for your cargo, calculate your estimated cost in seconds and get a corporate offer.',
      'quotePage.svc.label': 'SHIPPING MODES',
      'quotePage.svc.title': 'Select a Service Type to Start Calculating',
      'quotePage.svc.desc': 'Click any card below to automatically select that service in the quote calculator.',
      'quotePage.c1.desc': '1–3 business days delivery for high-priority documents and urgent commercial parcels.',
      'quotePage.c1.rate': 'Base: €28 + €12 / kg',
      'quotePage.c2.desc': '4–7 business days budget-friendly scheduled road transport across Europe and MENA.',
      'quotePage.c2.rate': 'Base: €18 + €6 / kg',
      'quotePage.c3.desc': 'Sea and intermodal transport for high-volume palletized cargo and full/partial containers.',
      'quotePage.c3.rate': 'Base: €85 + €4 / kg',
      'quotePage.c4.desc': 'Smart warehousing, packaging and regional micro-distribution for e-commerce and B2B.',
      'quotePage.c4.rate': 'Base: €45 + €8 / kg',
      'quotePage.form.title': 'Calculate Instant Price Quote',
      'quotePage.form.subtitle': 'Fill in all fields to view the estimated freight charge for your route right away.',
      'quotePage.why.title': 'Why AREL EXPRESS?',
      'quotePage.why.1': '• Direct, insured delivery to 120+ countries',
      'quotePage.why.2': '• Customs brokerage & pre-clearance document checks',
      'quotePage.why.3': '• Up to 25% corporate discount on regular shipments',
      'quotePage.why.4': '• 24/7 live shipment tracking with SMS & email alerts',
      'quotePage.bulk.title': 'Special Project or Bulk Shipment?',
      'quotePage.bulk.desc': 'We offer tailored freight contracts for shipments over 500 kg.',
      'contactPage.hero.label': 'CONTACT & SUPPORT',
      'contactPage.hero.title': 'We Are Here to Help You.',
      'contactPage.hero.desc': 'Reach our support team for shipment tracking, damage & insurance claims or corporate logistics partnerships.',
      'contactPage.form.title': 'Send Us a Message',
      'contactPage.form.subtitle': 'Our operations team responds within 2 business hours after you submit the form.',
      'contactPage.f.name': 'Full Name',
      'contactPage.f.name.ph': 'e.g. Jane Doe',
      'contactPage.f.email.ph': 'jane@example.com',
      'contactPage.f.subject': 'Subject',
      'contactPage.sub.tracking': 'Shipment Tracking & Delivery Status',
      'contactPage.sub.corporate': 'Corporate Partnership & Pricing',
      'contactPage.sub.insurance': 'Damage & Insurance Claim',
      'contactPage.sub.other': 'General Inquiry',
      'contactPage.f.msg': 'Your Message',
      'contactPage.f.msg.ph': 'Please include details and your tracking number if available (at least 10 chars)...',
      'contactPage.f.submit': 'Send Message',
      'contactPage.ist.title': 'Istanbul Headquarters',
      'contactPage.ist.hours': 'Mon–Fri 08:30 – 19:00 | Sat 09:00 – 15:00',
      'contactPage.ber.title': 'Berlin European Operations Hub',
      'contactPage.ber.hours': '24/7 Active Transit & Customs Coordination',
      'common.address': 'Address:', 'common.phone': 'Phone:', 'common.email': 'Email:', 'common.hours': 'Hours:',
      'cta.title': 'Ready to Start a New Shipment?',
      'cta.desc': 'Simplify your processes with a powerful and trusted logistics partner.',
      'cta.btn.quote': 'Get a Quote', 'cta.btn.track': 'Track a Shipment', 'cta.btn.contact': 'Contact Us',
      'footer.desc': 'Your international logistics partner since 2011, delivering reliable, innovative and on-time solutions to businesses and individuals in 120+ countries.',
      'footer.col1.title': 'Quick Links', 'footer.col2.title': 'Logistics Services',
      'footer.col3.title': 'Customer Support', 'footer.col4.title': 'Contact',
      'footer.col1.links': ['Home','About Us','Price Quote','Track Cargo','Contact'],
      'footer.col2.links': ['Express Delivery','International Freight','Corporate Logistics','Air & Sea Cargo','Storage & Distribution'],
      'footer.col3.links': ['Track Cargo','Price Calculator','Help & Support','Damage & Insurance','Terms of Service'],
      'footer.copyright': '© 2026 AREL EXPRESS Logistics Inc. All rights reserved.',
      'modal.tracking.label': 'SHIPMENT TRACKING', 'modal.tracking.title': 'Shipment Tracking Details',
      'modal.tracking.note': 'This information has been created as sample data for demonstration and preview purposes.',
      'modal.quote.title': 'Logistics Price Quote',
      'modal.quote.note': 'The calculated amounts are estimated freight and shipping charges. Our representative will contact you for a precise quote.',
      'quote.f.name': 'Full Name / Company Name', 'quote.f.email': 'Email Address',
      'quote.f.origin': 'Origin (City / Country)', 'quote.f.dest': 'Destination (City / Country)',
      'quote.f.service': 'Service Type', 'quote.f.weight': 'Estimated Weight (kg)',
      'quote.f.name.ph': 'e.g. John Smith', 'quote.f.email.ph': 'john@company.com',
      'quote.f.origin.ph': 'e.g. London, UK', 'quote.f.dest.ph': 'e.g. New York, USA',
      'quote.f.weight.ph': 'e.g. 5', 'quote.f.submit': 'Calculate & Submit Quote',
      'quote.service.express': 'International Express Air Freight',
      'quote.service.economy': 'Economy Road Freight',
      'quote.service.freight': 'Heavy Cargo & Container Freight',
      'quote.service.business': 'Corporate Storage & Supply Chain',
      'quote.res.label': 'Estimated Cost:',
      'quote.res.summary': 'Calculated {service} tariff for {weight} kg on the {origin} \u2192 {dest} route.',
      'quote.res.note': 'Your request has been forwarded to our representative. You will be contacted within 15 minutes for corporate discounts.',
      'modal.login.title': 'Sign In',
      'login.f.email': 'Email Address', 'login.f.password': 'Password',
      'login.f.email.ph': 'example@email.com', 'login.f.password.ph': 'Enter your password',
      'login.f.remember': 'Remember me', 'login.f.forgot': 'Forgot password?',
      'login.f.submit': 'Sign In', 'login.f.switch': "Don't have an account?",
      'login.f.switch.link': 'Create Account',
      'modal.register.title': 'Create Account',
      'register.f.name': 'Full Name', 'register.f.email': 'Email Address',
      'register.f.phone': 'Phone', 'register.f.company': 'Company (Optional)',
      'register.f.password': 'Password', 'register.f.password2': 'Confirm Password',
      'register.f.name.ph': 'John Smith', 'register.f.email.ph': 'example@email.com',
      'register.f.phone.ph': '+1 555 000 0000', 'register.f.company.ph': 'Company name',
      'register.f.password.ph': 'At least 8 characters', 'register.f.password2.ph': 'Re-enter your password',
      'register.f.terms.html': 'I agree to the <a href="hakkimizda.html">terms of service</a>',
      'register.f.submit': 'Create Account',
      'register.f.switch': 'Already have an account?', 'register.f.switch.link': 'Sign In',
      'track.origin': 'Origin Point', 'track.destination': 'Destination Point',
      'track.service': 'Service Type', 'track.weight': 'Total Weight',
      'track.estDelivery': 'Estimated Delivery', 'track.currentLoc': 'Current Location',
      'track.history': 'Shipment Movement History', 'track.pending': 'Pending',
      'track.err.empty': 'Please enter a valid tracking number.',
      'track.err.notfound': 'Shipment <strong>{num}</strong> was not found. Please check the number and try again.<br><br>Demo tracking numbers: <strong>ARL20261120482</strong> or <strong>ARL20261118776</strong>',
      'err.nameMin': 'Name / company must be at least 2 characters.',
      'err.emailInvalid': 'Please enter a valid email address.',
      'err.originEmpty': 'Origin point cannot be empty.',
      'err.destEmpty': 'Destination point cannot be empty.',
      'err.weightInvalid': 'Estimated weight must be a number greater than 0.',
      'err.loginPass': 'Password must be at least 8 characters.',
      'err.regPass': 'Password must be at least 8 characters.',
      'err.regPassMatch': 'Passwords do not match.',
      'err.regTerms': 'You must accept the terms of service.',
      'err.phoneInvalid': 'Please enter a valid phone number.',
      'err.emailExists': 'An account with this email already exists.',
      'err.userNotFound': 'No account found with this email. Please create an account first.',
      'err.wrongPassword': 'Incorrect password. Please try again.',
      'err.contactMsg': 'Your message must be at least 10 characters.',
      'ok.login': 'Signed in successfully! Welcome, {name}.',
      'ok.register': 'Account created, {name}! You can now sign in.',
      'ok.contact': 'Thank you {name}! Your message has been sent to our support team; we will reply within 2 business hours.',
      'fx.currency.label': 'Currency',
      'fx.btn.refresh': 'Refresh Rate',
      'fx.auto.on': 'Auto: {sec}s',
      'fx.auto.off': 'Auto: Paused',
      'fx.auto.fetching': 'Updating...',
      'fx.source.note': 'Live exchange rates are fetched from an open currency API every 5 seconds.',
      'fx.status.loading': 'Fetching live exchange rates from API...',
      'fx.status.error': 'Unable to reach the currency API (offline or server error). Quotes are calculated in base EUR.',
      'fx.status.staleError': 'Live refresh failed; using the last received rate. Retrying in 5s...',
      'fx.meta.apiDate': 'Rate Date: {date}',
      'fx.meta.lastUpdate': 'Last Updated: {time}',
      'fx.card.rate': 'Base: {base} + {perKg} / kg',
      'fx.quote.eurEquiv': 'Base tariff equivalent: €{eur}',
      'fx.quote.fallbackNote': 'Live rate unavailable; amount is shown in EUR.'
    },
    ja: {
      'page.title': 'AREL EXPRESS — 国際宅配便・物流サービス',
      'page.title.about': '私たちについて — AREL EXPRESS',
      'page.title.quote': 'お見積り・サービス — AREL EXPRESS',
      'page.title.contact': 'お問い合わせ — AREL EXPRESS',
      'nav.home': 'ホーム', 'nav.about': '私たちについて', 'nav.quote': '見積もり',
      'nav.contact': 'お問い合わせ', 'nav.track': '貨物追跡', 'nav.signin': 'ログイン',
      'nav.register': 'アカウント作成', 'nav.logout': 'ログアウト', 'nav.getquote': '見積もりを取る',
      'hero.title': '荷物だけでなく、信頼を運びます。',
      'hero.desc': 'お客様のビジネスを国境を越えて拡大するために開発された次世代物流ソリューション。市内エクスプレス配達から大陸間輸送まで、世界全体をつなぎます。',
      'hero.btn.track': '荷物を追跡する', 'hero.btn.about': '私たちについて',
      'tracking.title': '荷物を追跡する',
      'tracking.hint': 'どこにいても、リアルタイムの貨物状況を確認できます。',
      'tracking.placeholder': '追跡番号を入力（例：ARL20261120482）',
      'tracking.btn': '貨物を追跡する',
      'tracking.example.prefix': 'デモ追跡番号：', 'tracking.example.or': 'または',
      'stat.packages': '配達された荷物', 'stat.countries': 'サービス提供国',
      'stat.ontime': '時間通り配達', 'stat.experience': '信頼と経験の年数',
      'home.services.label': '物流ソリューション',
      'home.services.title': 'あらゆるニーズに応える輸送モデル。',
      'home.services.desc': '航空エクスプレスから陸上輸送、重量貨物、企業向け保管まで一貫したサービスを提供します。',
      'svc.express.title': 'エクスプレス航空貨物',
      'svc.express.desc': '緊急の国際貨物向けに、24〜72時間以内の優先通関とドアツードア配送を実現。',
      'svc.economy.title': 'エコノミー陸上輸送',
      'svc.economy.desc': 'ヨーロッパおよび周辺地域への定期運行でコスト効率と安全性を両立した陸上輸送。',
      'svc.freight.title': '重量貨物・コンテナ輸送',
      'svc.freight.desc': '大型パレット貨物やFCL/LCL海上コンテナ向けの専門輸送ソリューション。',
      'svc.business.title': '企業向け保管・配送',
      'svc.business.desc': 'スマート在庫管理、注文処理、地域配送拠点によるシームレスなサプライチェーン。',
      'svc.cta': '見積もりを計算 \u2192',
      'about.hero.label': '私たちについて',
      'about.hero.title': '法人物流における15年以上の信頼とテクノロジー。',
      'about.hero.desc': '2011年にイスタンブールで設立されたAREL EXPRESSは、ヨーロッパ・アジア・アメリカ120カ国以上に空陸海の物流網を提供するグローバルブランドです。',
      'about.values.label': '私たちの価値観',
      'about.values.title': 'すべての輸送に透明性と定時性を。',
      'about.values.desc': 'デジタル追跡基盤、通関の専門知識、持続可能な輸送網により安定した配送体験を提供します。',
      'about.v1.title': 'ミッション',
      'about.v1.desc': '中小企業から大手企業まで、迅速で保険付き・追跡可能な物流プロセスで越境ビジネスを支援します。',
      'about.v2.title': 'ビジョン',
      'about.v2.desc': 'カーボンニュートラルな輸送ルートとAIルート最適化により、ユーラシアで最も信頼される環境に優しい物流の架け橋になること。',
      'about.v3.title': '品質と安全性',
      'about.v3.desc': 'ISO 9001およびIATA認証拠点において、すべての貨物をバーコード追跡と包括的貨物保険で保護します。',
      'network.label': 'グローバルプレゼンス', 'network.title': '国境を越えた、シームレスな接続。',
      'network.desc': '私たちの物流ネットワークは6大陸にわたり、グローバル貿易の中心地を高速・信頼性・持続可能なルートで結びます。',
      'network.c1.text': 'グローバル配送センター', 'network.c1.sub': 'ヨーロッパ、アジア、アメリカ全域',
      'network.c2.text': '主要貿易ルート', 'network.c2.sub': '毎日定期直行便',
      'network.c3.text': '大陸カバレッジ', 'network.c3.sub': '120カ国以上でドアツードア配送',
      'network.c4.text': '24時間年中無休', 'network.c4.sub': 'リアルタイム輸送追跡',
      'quotePage.hero.label': '見積もり・サービス',
      'quotePage.hero.title': '明確な運賃計算と最適な物流ソリューション。',
      'quotePage.hero.desc': '最適な輸送方法を選択し、数秒で概算費用を計算して法人向けの見積もりを取得できます。',
      'quotePage.svc.label': '輸送モード',
      'quotePage.svc.title': 'サービス種類を選択して計算を開始',
      'quotePage.svc.desc': '下のカードをクリックすると、見積もりフォームで該当サービスが自動選択されます。',
      'quotePage.c1.desc': '1〜3営業日で配送する高優先度の書類・商業貨物向けの最速プラン。',
      'quotePage.c1.rate': '基本：€28 + €12 / kg',
      'quotePage.c2.desc': '4〜7営業日でヨーロッパ・中東を結ぶ経済的な定期陸上輸送。',
      'quotePage.c2.rate': '基本：€18 + €6 / kg',
      'quotePage.c3.desc': '大量パレット貨物やコンテナ向けの海上・複合一貫輸送。',
      'quotePage.c3.rate': '基本：€85 + €4 / kg',
      'quotePage.c4.desc': 'EC・B2B企業向けのスマート在庫管理、梱包、地域配送。',
      'quotePage.c4.rate': '基本：€45 + €8 / kg',
      'quotePage.form.title': '即時料金見積もり',
      'quotePage.form.subtitle': 'すべての項目を入力すると、ルートの概算運賃がすぐに表示されます。',
      'quotePage.why.title': 'AREL EXPRESSが選ばれる理由',
      'quotePage.why.1': '• 120カ国以上への直行・保険付き配送',
      'quotePage.why.2': '• 通関手続きおよび書類の事前確認サポート',
      'quotePage.why.3': '• 定期発送で最大25%の法人割引',
      'quotePage.why.4': '• 24時間リアルタイム追跡とSMS/メール通知',
      'quotePage.bulk.title': '特別プロジェクト・大量輸送ですか？',
      'quotePage.bulk.desc': '500 kg以上の貨物向けに特別運賃契約をご用意しています。',
      'contactPage.hero.label': 'お問い合わせ・サポート',
      'contactPage.hero.title': 'お客様をサポートいたします。',
      'contactPage.hero.desc': '貨物追跡、損害・保険請求、法人提携に関するご質問はサポートチームまでお気軽にご連絡ください。',
      'contactPage.form.title': 'メッセージを送信',
      'contactPage.form.subtitle': 'フォーム送信後、2営業時間以内に担当部署よりご連絡いたします。',
      'contactPage.f.name': 'お名前',
      'contactPage.f.name.ph': '例：山田花子',
      'contactPage.f.email.ph': 'hanako@example.com',
      'contactPage.f.subject': '件名',
      'contactPage.sub.tracking': '貨物追跡・配送状況',
      'contactPage.sub.corporate': '法人契約・料金について',
      'contactPage.sub.insurance': '損害・保険請求',
      'contactPage.sub.other': 'その他のお問い合わせ',
      'contactPage.f.msg': 'メッセージ内容',
      'contactPage.f.msg.ph': '追跡番号がある場合はあわせて詳細をご記入ください（10文字以上）...',
      'contactPage.f.submit': 'メッセージを送信',
      'contactPage.ist.title': 'イスタンブール本社',
      'contactPage.ist.hours': '平日 08:30 – 19:00 | 土曜 09:00 – 15:00',
      'contactPage.ber.title': 'ベルリン欧州オペレーションセンター',
      'contactPage.ber.hours': '24時間年中無休 輸送・通関調整',
      'common.address': '住所：', 'common.phone': '電話：', 'common.email': 'メール：', 'common.hours': '営業時間：',
      'cta.title': '新しい発送を始める準備はできていますか？',
      'cta.desc': '信頼できる強力な物流パートナーでプロセスを簡素化しましょう。',
      'cta.btn.quote': '見積もりを取る', 'cta.btn.track': '貨物を追跡する', 'cta.btn.contact': 'お問い合わせ',
      'footer.desc': '2011年以来、120カ国以上の企業・個人に信頼性・革新性・時間通りの配送ソリューションを提供する国際物流パートナー。',
      'footer.col1.title': 'クイックリンク', 'footer.col2.title': '物流サービス',
      'footer.col3.title': 'カスタマーサポート', 'footer.col4.title': 'お問い合わせ',
      'footer.col1.links': ['ホーム','私たちについて','見積もり','貨物追跡','お問い合わせ'],
      'footer.col2.links': ['エクスプレス配送','国際輸送','企業向け物流','航空・海上貨物','保管・配送'],
      'footer.col3.links': ['貨物追跡','料金計算','ヘルプ・サポート','損害・保険','サービス規約'],
      'footer.copyright': '© 2026 AREL EXPRESS ロジスティクス株式会社. 無断複製禁止。',
      'modal.tracking.label': '貨物追跡', 'modal.tracking.title': '貨物追跡詳細',
      'modal.tracking.note': 'この情報はデモンストレーションおよびプレビュー目的でサンプルデータとして作成されたものです。',
      'modal.quote.title': '物流価格見積もり',
      'modal.quote.note': '計算された金額は概算の運賃・輸送料金です。正確な見積もりについては担当者よりご連絡いたします。',
      'quote.f.name': '氏名 / 会社名', 'quote.f.email': 'メールアドレス',
      'quote.f.origin': '出発地（都市 / 国）', 'quote.f.dest': '目的地（都市 / 国）',
      'quote.f.service': 'サービス種類', 'quote.f.weight': '推定重量（kg）',
      'quote.f.name.ph': '例：山田太郎', 'quote.f.email.ph': 'yamada@company.com',
      'quote.f.origin.ph': '例：東京、日本', 'quote.f.dest.ph': '例：ニューヨーク、米国',
      'quote.f.weight.ph': '例：5', 'quote.f.submit': '見積もりを計算して送信',
      'quote.service.express': '国際エクスプレス航空貨物',
      'quote.service.economy': 'エコノミー陸上輸送',
      'quote.service.freight': '重量貨物・コンテナ輸送',
      'quote.service.business': '企業向け保管・サプライチェーン',
      'quote.res.label': '概算金額：',
      'quote.res.summary': '{origin} \u2192 {dest} ルート、重量 {weight} kg（{service}）の概算料金です。',
      'quote.res.note': 'ご依頼は担当者に送信されました。法人割引のご案内について15分以内にご連絡いたします。',
      'modal.login.title': 'ログイン',
      'login.f.email': 'メールアドレス', 'login.f.password': 'パスワード',
      'login.f.email.ph': 'example@email.com', 'login.f.password.ph': 'パスワードを入力',
      'login.f.remember': 'ログイン状態を維持', 'login.f.forgot': 'パスワードを忘れた？',
      'login.f.submit': 'ログイン', 'login.f.switch': 'アカウントをお持ちでないですか？',
      'login.f.switch.link': 'アカウント作成',
      'modal.register.title': 'アカウント作成',
      'register.f.name': '氏名', 'register.f.email': 'メールアドレス',
      'register.f.phone': '電話番号', 'register.f.company': '会社名（任意）',
      'register.f.password': 'パスワード', 'register.f.password2': 'パスワード確認',
      'register.f.name.ph': '山田太郎', 'register.f.email.ph': 'example@email.com',
      'register.f.phone.ph': '+81 90 0000 0000', 'register.f.company.ph': '会社名',
      'register.f.password.ph': '8文字以上', 'register.f.password2.ph': 'パスワードを再入力',
      'register.f.terms.html': '<a href="hakkimizda.html">利用規約</a>に同意します',
      'register.f.submit': 'アカウント作成',
      'register.f.switch': 'すでにアカウントをお持ちですか？', 'register.f.switch.link': 'ログイン',
      'track.origin': '出発地', 'track.destination': '目的地',
      'track.service': 'サービス種類', 'track.weight': '総重量',
      'track.estDelivery': '配送予定日', 'track.currentLoc': '現在地',
      'track.history': '配送履歴', 'track.pending': '待機中',
      'track.err.empty': '有効な追跡番号を入力してください。',
      'track.err.notfound': '追跡番号 <strong>{num}</strong> の貨物が見つかりませんでした。番号をご確認のうえ再試行してください。<br><br>デモ用追跡番号：<strong>ARL20261120482</strong> または <strong>ARL20261118776</strong>',
      'err.nameMin': '氏名・会社名は2文字以上で入力してください。',
      'err.emailInvalid': '有効なメールアドレスを入力してください。',
      'err.originEmpty': '出発地を入力してください。',
      'err.destEmpty': '目的地を入力してください。',
      'err.weightInvalid': '推定重量は0より大きい数値で入力してください。',
      'err.loginPass': 'パスワードは8文字以上で入力してください。',
      'err.regPass': 'パスワードは8文字以上で入力してください。',
      'err.regPassMatch': 'パスワードが一致しません。',
      'err.regTerms': '利用規約への同意が必要です。',
      'err.phoneInvalid': '有効な電話番号を入力してください。',
      'err.emailExists': 'このメールアドレスはすでに登録されています。',
      'err.userNotFound': 'このメールアドレスのアカウントが見つかりません。先にアカウントを作成してください。',
      'err.wrongPassword': 'パスワードが正しくありません。もう一度お試しください。',
      'err.contactMsg': 'メッセージは10文字以上で入力してください。',
      'ok.login': 'ログインしました！ようこそ、{name} 様。',
      'ok.register': 'アカウントが作成されました、{name} 様！ログインできます。',
      'ok.contact': '{name} 様、ありがとうございます！メッセージはサポートチームに送信されました。2営業時間以内にご返信いたします。',
      'fx.currency.label': '通貨',
      'fx.btn.refresh': '今すぐ更新',
      'fx.auto.on': '自動更新: {sec}秒',
      'fx.auto.off': '自動更新: 停止',
      'fx.auto.fetching': '更新中...',
      'fx.source.note': '為替レートはオープンAPI（fetch）から5秒ごとに自動更新されます。',
      'fx.status.loading': 'APIから最新の為替レートを取得しています...',
      'fx.status.error': '為替APIに接続できませんでした（オフラインまたはサーバーエラー）。見積もりは基準通貨EURで計算されます。',
      'fx.status.staleError': '最新レートの取得に失敗したため、前回取得したレートを使用しています。5秒後に再試行します...',
      'fx.meta.apiDate': 'レート基準日: {date}',
      'fx.meta.lastUpdate': '最終更新: {time}',
      'fx.card.rate': '基本：{base} + {perKg} / kg',
      'fx.quote.eurEquiv': '基準運賃換算：€{eur}',
      'fx.quote.fallbackNote': '為替レートを取得できないため、EURで表示しています。'
    }
  };

  function tr(key, vars) {
    var dict = i18n[currentLang] || i18n.tr;
    var text = dict[key] !== undefined ? dict[key] : (i18n.tr[key] || '');
    if (vars) {
      Object.keys(vars).forEach(function(k) {
        text = text.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
      });
    }
    return text;
  }

  // Sayfalar arası tercih senkronizasyonu (localStorage ve window.name)
  function readPrefs() {
    var ls = null;
    var wn = null;
    try { ls = JSON.parse(localStorage.getItem('arel_prefs_v1')); } catch (e) {}
    try {
      if (window.name && window.name.indexOf('AREL_PREFS:') === 0) {
        wn = JSON.parse(window.name.slice(11));
      }
    } catch (e) {}
    var best = (ls && wn) ? (wn.ts > ls.ts ? wn : ls) : (wn || ls);
    var osDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var legacyTheme = null;
    var legacyLang = null;
    var legacyCurrency = null;
    try {
      legacyTheme = localStorage.getItem('arel_theme');
      legacyLang = localStorage.getItem('arel_lang');
      legacyCurrency = localStorage.getItem('arel_currency');
    } catch (e) {}
    return {
      theme: (best && best.theme) || legacyTheme || (osDark ? 'dark' : 'light'),
      lang: (best && best.lang) || legacyLang || 'tr',
      currency: (best && best.currency) || legacyCurrency || 'TRY',
      ts: (best && best.ts) || 0
    };
  }

  function writePrefs(partial) {
    var prev = readPrefs();
    var next = {
      theme: partial.theme || prev.theme,
      lang: partial.lang || prev.lang,
      currency: partial.currency || prev.currency,
      ts: Date.now()
    };
    try {
      localStorage.setItem('arel_prefs_v1', JSON.stringify(next));
      localStorage.setItem('arel_theme', next.theme);
      localStorage.setItem('arel_lang', next.lang);
      localStorage.setItem('arel_currency', next.currency);
    } catch (e) {}
    try {
      window.name = 'AREL_PREFS:' + JSON.stringify(next);
    } catch (e) {}
  }

  // Dil seçici ve çeviri uygulama işlemleri
  var langSelector = document.getElementById('langSelector');
  var langBtn = document.getElementById('langBtn');
  var langDropdown = document.getElementById('langDropdown');
  var langCurrentFlag = document.getElementById('langCurrentFlag');
  var langCurrentCode = document.getElementById('langCurrentCode');
  var mobileLangBtns = document.querySelectorAll('.mobile-lang-btn');

  function syncLangUI(lang) {
    if (langDropdown) {
      var activeOpt = langDropdown.querySelector('.lang-option[data-lang="' + lang + '"]');
      if (activeOpt) {
        var flag = activeOpt.querySelector('.lang-flag');
        if (flag && langCurrentFlag) langCurrentFlag.src = flag.src;
        if (langCurrentFlag) langCurrentFlag.alt = activeOpt.dataset.label;
        if (langCurrentCode) langCurrentCode.textContent = activeOpt.dataset.label;
        langDropdown.querySelectorAll('.lang-option').forEach(function(o) { o.classList.remove('active'); });
        activeOpt.classList.add('active');
      }
    }
    mobileLangBtns.forEach(function(btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  function applyLanguage(lang, persist) {
    var t = i18n[lang];
    if (!t) return;
    currentLang = lang;

    function setText(sel, key) {
      var el = document.querySelector(sel);
      if (el && t[key] !== undefined) el.textContent = t[key];
    }
    function setAttr(sel, attr, key) {
      var el = document.querySelector(sel);
      if (el && t[key] !== undefined) el.setAttribute(attr, t[key]);
    }

    // data-i18n özniteliğine sahip öğeleri çevir
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        if (el.tagName === 'TITLE') {
          document.title = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(function(el) {
      var key = el.getAttribute('data-i18n-ph');
      if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
    });

    // Üst menü bağlantıları
    setText('.nav-link[href="index.html"]', 'nav.home');
    setText('.nav-link[href="hakkimizda.html"]', 'nav.about');
    setText('.nav-link[href="teklif.html"]', 'nav.quote');
    setText('.nav-link[href="iletisim.html"]', 'nav.contact');
    setText('.nav-track-btn', 'nav.track');
    var signinEl = document.getElementById('openLoginBtn');
    if (signinEl) {
      var signinSvg = signinEl.querySelector('svg');
      signinEl.textContent = '\u00a0' + (t['nav.signin'] || '');
      if (signinSvg) signinEl.insertBefore(signinSvg, signinEl.firstChild);
    }
    setText('#openRegisterBtn', 'nav.register');
    setText('#openQuoteBtn', 'nav.getquote');
    setText('#mobileLoginBtn', 'nav.signin');
    setText('#mobileRegisterBtn', 'nav.register');

    // Ana giriş alanı
    setText('.hero-content h1', 'hero.title');
    setText('.hero-content > p', 'hero.desc');
    var heroBtns = document.querySelectorAll('.hero-buttons .btn');
    if (heroBtns[0]) heroBtns[0].textContent = t['hero.btn.track'] || '';
    if (heroBtns[1]) heroBtns[1].textContent = t['hero.btn.about'] || '';

    // Kargo takip çubuğu
    setText('.tracking-bar-info h3', 'tracking.title');
    setText('.tracking-hint', 'tracking.hint');
    setAttr('#trackingInput', 'placeholder', 'tracking.placeholder');
    setText('#trackingBtn', 'tracking.btn');
    var exEl = document.querySelector('.tracking-example');
    if (exEl) {
      exEl.innerHTML = (t['tracking.example.prefix'] || '') +
        ' <strong>ARL20261120482</strong> ' + (t['tracking.example.or'] || 'veya') +
        ' <strong>ARL20261118776</strong>';
    }

    // İstatistikler
    var statLabels = document.querySelectorAll('.stat-label');
    ['stat.packages','stat.countries','stat.ontime','stat.experience'].forEach(function(k,i){
      if (statLabels[i] && t[k]) statLabels[i].textContent = t[k];
    });

    // Küresel ağ bölümü
    setText('.network-section .section-label', 'network.label');
    setText('.network-header h2', 'network.title');
    setText('.network-header > p', 'network.desc');
    var cards = document.querySelectorAll('.highlight-card');
    [['network.c1.text','network.c1.sub'],['network.c2.text','network.c2.sub'],
     ['network.c3.text','network.c3.sub'],['network.c4.text','network.c4.sub']].forEach(function(keys,i){
      if (!cards[i]) return;
      var tx = cards[i].querySelector('.highlight-text');
      var sb = cards[i].querySelector('.highlight-sub');
      if (tx && t[keys[0]]) tx.textContent = t[keys[0]];
      if (sb && t[keys[1]]) sb.textContent = t[keys[1]];
    });

    // Teklif çağrısı alanı
    setText('.cta-content h2', 'cta.title');
    setText('.cta-content > p', 'cta.desc');
    var ctaBtns = document.querySelectorAll('.cta-buttons .btn');
    if (ctaBtns[0]) ctaBtns[0].textContent = t['cta.btn.quote'] || '';
    if (ctaBtns[1] && !ctaBtns[1].hasAttribute('data-i18n')) ctaBtns[1].textContent = t['cta.btn.track'] || '';

    // Alt bilgi
    setText('.footer-description', 'footer.desc');
    var fColTitles = document.querySelectorAll('.footer-col h4');
    ['footer.col1.title','footer.col2.title','footer.col3.title','footer.col4.title'].forEach(function(k,i){
      if (fColTitles[i] && t[k]) fColTitles[i].textContent = t[k];
    });
    var fCols = document.querySelectorAll('.footer-col ul:not(.footer-contact)');
    ['footer.col1.links','footer.col2.links','footer.col3.links'].forEach(function(k,ci){
      var col = fCols[ci]; var links = t[k];
      if (!col || !links) return;
      col.querySelectorAll('a').forEach(function(a,li){ if (links[li]) a.textContent = links[li]; });
    });
    setText('.footer-copyright', 'footer.copyright');

    // Kargo takip penceresi
    setText('#trackingModal .section-label', 'modal.tracking.label');
    setText('#trackingModalTitle', 'modal.tracking.title');
    var tmNote = document.querySelector('#trackingModal .tracking-demo-note');
    if (tmNote && t['modal.tracking.note']) tmNote.textContent = t['modal.tracking.note'];

    // Fiyat teklifi penceresi
    setText('#quoteModalTitle', 'modal.quote.title');
    var qNote = document.querySelector('#quoteModal .tracking-demo-note');
    if (qNote && t['modal.quote.note']) qNote.textContent = t['modal.quote.note'];
    var qLabels = document.querySelectorAll('#quoteForm .form-label');
    ['quote.f.name','quote.f.email','quote.f.origin','quote.f.dest','quote.f.service','quote.f.weight'].forEach(function(k,i){
      if (qLabels[i] && t[k]) qLabels[i].textContent = t[k];
    });
    setAttr('#quoteName','placeholder','quote.f.name.ph');
    setAttr('#quoteEmail','placeholder','quote.f.email.ph');
    setAttr('#quoteOrigin','placeholder','quote.f.origin.ph');
    setAttr('#quoteDestination','placeholder','quote.f.dest.ph');
    setAttr('#quoteWeight','placeholder','quote.f.weight.ph');
    setText('#quoteSubmitBtn', 'quote.f.submit');
    var svcSelect = document.getElementById('quoteService');
    if (svcSelect) {
      ['quote.service.express','quote.service.economy','quote.service.freight','quote.service.business'].forEach(function(k,i){
        var opt = svcSelect.querySelectorAll('option')[i];
        if (opt && t[k]) opt.textContent = t[k];
      });
    }

    // Giriş penceresi
    setText('#loginModalTitle', 'modal.login.title');
    var lLabels = document.querySelectorAll('#loginForm .form-label');
    if (lLabels[0] && t['login.f.email']) lLabels[0].textContent = t['login.f.email'];
    if (lLabels[1] && t['login.f.password']) lLabels[1].textContent = t['login.f.password'];
    setAttr('#loginEmail','placeholder','login.f.email.ph');
    setAttr('#loginPassword','placeholder','login.f.password.ph');
    setText('#loginForm .auth-forgot', 'login.f.forgot');
    var lRemember = document.querySelector('#loginForm .auth-checkbox');
    if (lRemember && t['login.f.remember']) {
      var lChk = lRemember.querySelector('input[type="checkbox"]');
      lRemember.textContent = '\u00a0' + t['login.f.remember'];
      if (lChk) lRemember.insertBefore(lChk, lRemember.firstChild);
    }
    var lSubmit = document.querySelector('#loginForm .btn-primary');
    if (lSubmit && t['login.f.submit']) lSubmit.textContent = t['login.f.submit'];
    var lSwitch = document.querySelector('#loginForm .auth-switch');
    if (lSwitch && t['login.f.switch']) {
      lSwitch.innerHTML = t['login.f.switch'] + ' <a href="#" id="switchToRegister">' + (t['login.f.switch.link']||'') + '</a>';
      var str = document.getElementById('switchToRegister');
      if (str) str.addEventListener('click', function(e){ e.preventDefault(); openRegister(e); });
    }

    // Kayıt penceresi
    setText('#registerModalTitle', 'modal.register.title');
    var rLabels = document.querySelectorAll('#registerForm .form-label');
    ['register.f.name','register.f.email','register.f.phone','register.f.company','register.f.password','register.f.password2'].forEach(function(k,i){
      if (rLabels[i] && t[k]) rLabels[i].textContent = t[k];
    });
    setAttr('#regName','placeholder','register.f.name.ph');
    setAttr('#regEmail','placeholder','register.f.email.ph');
    setAttr('#regPhone','placeholder','register.f.phone.ph');
    setAttr('#regCompany','placeholder','register.f.company.ph');
    setAttr('#regPassword','placeholder','register.f.password.ph');
    setAttr('#regPasswordConfirm','placeholder','register.f.password2.ph');
    var rTerms = document.querySelector('#registerForm .auth-checkbox');
    if (rTerms && t['register.f.terms.html']) {
      var rChk = rTerms.querySelector('input[type="checkbox"]');
      rTerms.innerHTML = '';
      if (rChk) rTerms.appendChild(rChk);
      rTerms.insertAdjacentHTML('beforeend', '\u00a0' + t['register.f.terms.html']);
    }
    var rSubmit = document.querySelector('#registerForm .btn-primary');
    if (rSubmit && t['register.f.submit']) rSubmit.textContent = t['register.f.submit'];
    var rSwitch = document.querySelector('#registerForm .auth-switch');
    if (rSwitch && t['register.f.switch']) {
      rSwitch.innerHTML = t['register.f.switch'] + ' <a href="#" id="switchToLogin">' + (t['register.f.switch.link']||'') + '</a>';
      var stl = document.getElementById('switchToLogin');
      if (stl) stl.addEventListener('click', function(e){ e.preventDefault(); openLogin(e); });
    }

    syncLangUI(lang);
    document.documentElement.setAttribute('lang', lang);
    if (persist !== false) {
      writePrefs({ lang: lang });
    }
    if (typeof refreshFxLanguageUI === 'function') {
      refreshFxLanguageUI();
    }
    if (typeof updateAuthUI === 'function') {
      updateAuthUI();
    }
  }

  if (langBtn && langSelector && langDropdown) {
    langBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      langSelector.classList.toggle('open');
    });

    document.addEventListener('click', function(e) {
      if (!langSelector.contains(e.target)) {
        langSelector.classList.remove('open');
      }
    });

    langDropdown.querySelectorAll('.lang-option').forEach(function(opt) {
      opt.addEventListener('click', function() {
        langSelector.classList.remove('open');
        applyLanguage(opt.dataset.lang, true);
      });
    });
  }

  mobileLangBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      applyLanguage(btn.dataset.lang, true);
    });
  });

  // Açık / koyu tema geçişi ve sekme senkronizasyonu
  var themeToggle = document.getElementById('themeToggle');
  var mobileThemeToggle = document.getElementById('mobileThemeToggle');

  function applyTheme(targetTheme, persist) {
    if (targetTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    if (persist !== false) {
      writePrefs({ theme: targetTheme });
    }
  }

  function handleThemeToggle() {
    var currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  }

  if (themeToggle) themeToggle.addEventListener('click', handleThemeToggle);
  if (mobileThemeToggle) mobileThemeToggle.addEventListener('click', handleThemeToggle);

  function syncPreferencesFromStore() {
    var prefs = readPrefs();
    applyTheme(prefs.theme, false);
    if (i18n[prefs.lang]) {
      applyLanguage(prefs.lang, false);
    }
    if (typeof syncCurrencyFromPrefs === 'function') {
      syncCurrencyFromPrefs(prefs.currency);
    }
    if (typeof updateAuthUI === 'function') {
      updateAuthUI();
    }
  }

  // İlk yüklemede senkronize et
  syncPreferencesFromStore();

  // Geri/İleri (bfcache), sekme geçişi ve açık sekmeler arası canlı senkronizasyon
  window.addEventListener('pageshow', syncPreferencesFromStore);
  window.addEventListener('storage', syncPreferencesFromStore);
  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) syncPreferencesFromStore();
  });

  // Sayfa içi kaydırmada sabit menü geçişi
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function() {
    if (!navbar) return;
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobil menü açma/kapama işlemleri
  const navHamburger = document.getElementById('navHamburger');
  const navMenu = document.getElementById('navMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMobileMenu() {
    if (!navHamburger || !navMenu || !mobileOverlay) return;
    navHamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  }

  if (navHamburger && navMenu && mobileOverlay) {
    navHamburger.addEventListener('click', toggleMobileMenu);
    mobileOverlay.addEventListener('click', toggleMobileMenu);

    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        if (navMenu.classList.contains('active')) {
          toggleMobileMenu();
        }
      });
    });
  }

  // Sayfa içi bağlantılarda yumuşak kaydırma
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#quote') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var navHeight = navbar ? navbar.offsetHeight : 72;
        var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // Örnek kargo takip verileri
  var shipmentData = {
    'ARL20261120482': {
      trackingNumber: 'ARL20261120482',
      status: 'Taşımada',
      statusCode: 4,
      service: 'Uluslararası Ekspres Hava Kargo',
      weight: '2.4 kg',
      origin: {
        city: 'Frankfurt',
        country: 'Almanya',
        facility: 'Frankfurt Ana Transfer Merkezi'
      },
      destination: {
        city: 'New York',
        country: 'Amerika Birleşik Devletleri',
        facility: 'JFK Dağıtım ve Gümrük Terminali'
      },
      estimatedDelivery: '22 Kasım 2026, 17:00',
      currentLocation: 'Londra Heathrow — Uluslararası Aktarma İstasyonu',
      timeline: [
        { step: 'Gönderi Kaydı Oluşturuldu', location: 'Frankfurt, Almanya', date: '18 Kas 2026', time: '09:14', completed: true },
        { step: 'Kurye Tarafından Teslim Alındı', location: 'Frankfurt Ana Transfer Merkezi', date: '18 Kas 2026', time: '14:32', completed: true },
        { step: 'Tasnif Merkezine Ulaştı', location: 'Frankfurt Havalimanı Lojistik Terminali', date: '19 Kas 2026', time: '02:47', completed: true },
        { step: 'Uluslararası Sevkiyat Aşamasında', location: 'Londra Heathrow — Aktarma İstasyonu', date: '20 Kas 2026', time: '08:15', completed: true, current: true },
        { step: 'Hedef Ülkeye Varış & Gümrükleme', location: 'JFK Dağıtım ve Gümrük Terminali', date: '', time: '', completed: false },
        { step: 'Dağıtıma Çıkarıldı & Teslimat', location: 'New York, Amerika Birleşik Devletleri', date: '', time: '', completed: false }
      ]
    },
    'ARL20261118776': {
      trackingNumber: 'ARL20261118776',
      status: 'Teslim Edildi',
      statusCode: 6,
      service: 'Standart Ekspres Dağıtım',
      weight: '0.8 kg',
      origin: {
        city: 'İstanbul',
        country: 'Türkiye',
        facility: 'İstanbul Avrupa Yakası Ana Lojistik Üssü'
      },
      destination: {
        city: 'Berlin',
        country: 'Almanya',
        facility: 'Berlin Merkez Dağıtım Terminali'
      },
      estimatedDelivery: '19 Kasım 2026',
      currentLocation: 'Teslim Edildi — Berlin, Almanya (İmza: K. Weber)',
      timeline: [
        { step: 'Gönderi Kaydı Oluşturuldu', location: 'İstanbul, Türkiye', date: '17 Kas 2026', time: '10:15', completed: true },
        { step: 'Kurye Tarafından Teslim Alındı', location: 'İstanbul Levent Şubesi', date: '17 Kas 2026', time: '15:20', completed: true },
        { step: 'Havalimanı Kargo Merkezine Sevk Edildi', location: 'İstanbul Havalimanı (IST) Kargo', date: '17 Kas 2026', time: '21:40', completed: true },
        { step: 'Uçuş Gerçekleşti ve Hedef Ülkeye İndi', location: 'Berlin Brandenburg Havalimanı (BER)', date: '18 Kas 2026', time: '11:05', completed: true },
        { step: 'Kurye Dağıtıma Çıkardı', location: 'Berlin Merkez Dağıtım Terminali', date: '19 Kas 2026', time: '08:30', completed: true },
        { step: 'Başarıyla Teslim Edildi', location: 'Berlin, Almanya — Alıcıya Bizzat Teslim Edildi', date: '19 Kas 2026', time: '13:45', completed: true }
      ]
    }
  };

  shipmentData['NLX20261120482'] = shipmentData['ARL20261120482'];
  shipmentData['AREL20261120482'] = shipmentData['ARL20261120482'];
  shipmentData['NLX20261118776'] = shipmentData['ARL20261118776'];
  shipmentData['AREL20261118776'] = shipmentData['ARL20261118776'];

  // Kargo takip sorgulama ve sonuç penceresi
  var trackingInput = document.getElementById('trackingInput');
  var trackingBtn = document.getElementById('trackingBtn');
  var trackingModal = document.getElementById('trackingModal');
  var trackingModalClose = document.getElementById('trackingModalClose');
  var trackingModalBody = document.getElementById('trackingModalBody');

  function getStatusClass(statusCode) {
    if (statusCode === 6) return 'status-delivered';
    if (statusCode >= 4) return 'status-transit';
    return 'status-processing';
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>'"]/g, function(tag) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag);
    });
  }

  function handleTracking() {
    if (!trackingInput) return;
    var input = trackingInput.value.trim().toUpperCase();

    if (!input) {
      showTrackingError(tr('track.err.empty'));
      return;
    }

    var shipment = shipmentData[input];

    if (!shipment) {
      showTrackingError(tr('track.err.notfound', { num: escapeHTML(input) }));
      return;
    }

    showTrackingResult(shipment);
  }

  function showTrackingError(message) {
    if (!trackingModalBody || !trackingModal) return;
    trackingModalBody.innerHTML = '<div class="tracking-error">' +
      '<div class="tracking-error-icon">' +
        '<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#D14343" stroke-width="1.75"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' +
      '</div>' +
      '<p>' + message + '</p>' +
    '</div>';
    trackingModal.classList.add('active');
    document.body.classList.add('modal-open');
  }

  function showTrackingResult(shipment) {
    if (!trackingModalBody || !trackingModal) return;
    var statusClass = getStatusClass(shipment.statusCode);

    var html = '<div class="tracking-result">' +
      '<div class="tracking-result-status">' +
        '<span class="tracking-result-status-badge ' + statusClass + '">' + shipment.status + '</span>' +
        '<span class="tracking-result-number">' + shipment.trackingNumber + '</span>' +
      '</div>' +
      '<div class="tracking-result-details">' +
        '<div class="tracking-detail-row">' +
          '<div class="tracking-detail-block">' +
            '<span class="tracking-detail-label">' + tr('track.origin') + '</span>' +
            '<span class="tracking-detail-value">' + shipment.origin.city + ', ' + shipment.origin.country + '</span>' +
            '<span class="tracking-detail-sub">' + shipment.origin.facility + '</span>' +
          '</div>' +
          '<div class="tracking-detail-arrow" aria-hidden="true">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>' +
          '</div>' +
          '<div class="tracking-detail-block">' +
            '<span class="tracking-detail-label">' + tr('track.destination') + '</span>' +
            '<span class="tracking-detail-value">' + shipment.destination.city + ', ' + shipment.destination.country + '</span>' +
            '<span class="tracking-detail-sub">' + shipment.destination.facility + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="tracking-detail-row tracking-detail-meta">' +
          '<div class="tracking-detail-block">' +
            '<span class="tracking-detail-label">' + tr('track.service') + '</span>' +
            '<span class="tracking-detail-value">' + shipment.service + '</span>' +
          '</div>' +
          '<div class="tracking-detail-block">' +
            '<span class="tracking-detail-label">' + tr('track.weight') + '</span>' +
            '<span class="tracking-detail-value">' + shipment.weight + '</span>' +
          '</div>' +
          '<div class="tracking-detail-block">' +
            '<span class="tracking-detail-label">' + tr('track.estDelivery') + '</span>' +
            '<span class="tracking-detail-value">' + shipment.estimatedDelivery + '</span>' +
          '</div>' +
          '<div class="tracking-detail-block">' +
            '<span class="tracking-detail-label">' + tr('track.currentLoc') + '</span>' +
            '<span class="tracking-detail-value">' + shipment.currentLocation + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tracking-timeline">' +
        '<h4>' + tr('track.history') + '</h4>' +
        '<div class="timeline-steps">';

    shipment.timeline.forEach(function(step) {
      var stepClass = 'timeline-step';
      if (step.completed) stepClass += ' completed';
      if (step.current) stepClass += ' current';

      html += '<div class="' + stepClass + '">' +
        '<div class="timeline-marker">' +
          (step.completed ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : '') +
        '</div>' +
        '<div class="timeline-content">' +
          '<div class="timeline-step-header">' +
            '<span class="timeline-step-name">' + step.step + '</span>' +
            (step.date ? '<span class="timeline-step-date">' + step.date + ' • ' + step.time + '</span>' : '<span class="timeline-step-date pending">' + tr('track.pending') + '</span>') +
          '</div>' +
          '<span class="timeline-step-location">' + step.location + '</span>' +
        '</div>' +
      '</div>';
    });

    html += '</div></div></div>';

    trackingModalBody.innerHTML = html;
    trackingModal.classList.add('active');
    document.body.classList.add('modal-open');
  }

  if (trackingBtn) {
    trackingBtn.addEventListener('click', handleTracking);
  }

  if (trackingInput) {
    trackingInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        handleTracking();
      }
    });
  }

  if (trackingModalClose && trackingModal) {
    trackingModalClose.addEventListener('click', function() {
      trackingModal.classList.remove('active');
      document.body.classList.remove('modal-open');
    });

    trackingModal.addEventListener('click', function(e) {
      if (e.target === trackingModal) {
        trackingModal.classList.remove('active');
        document.body.classList.remove('modal-open');
      }
    });
  }

  // Form doğrulama ve yardımcı fonksiyonlar
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    var digits = phone.replace(/\D/g, '');
    return /^[+\d\s().-]+$/.test(phone) && digits.length >= 7 && digits.length <= 15;
  }

  function clearFormErrors(form) {
    if (!form) return;
    form.querySelectorAll('.input-error').forEach(function(el) {
      el.classList.remove('input-error');
    });
  }

  function markInputError(inputEl) {
    if (inputEl) inputEl.classList.add('input-error');
  }

  function showFormFeedback(el, type, message) {
    if (!el) return;
    el.className = 'form-feedback ' + type;
    el.textContent = message;
  }

  function hideFormFeedback(el) {
    if (!el) return;
    el.className = 'form-feedback';
    el.textContent = '';
  }

  var serviceRates = {
    express: { base: 28, perKg: 12, titleKey: 'quote.service.express' },
    economy: { base: 18, perKg: 6, titleKey: 'quote.service.economy' },
    freight: { base: 85, perKg: 4, titleKey: 'quote.service.freight' },
    business: { base: 45, perKg: 8, titleKey: 'quote.service.business' }
  };

  // Canlı döviz kuru API entegrasyonu (5 saniyede bir otomatik güncelleme)
  var FX_REFRESH_INTERVAL = 5;
  var FX_PRIMARY_API = 'https://open.er-api.com/v6/latest/EUR';
  var FX_FALLBACK_API = 'https://api.frankfurter.app/latest?from=EUR&to=TRY,USD,GBP,JPY';

  var fxCurrencies = {
    TRY: { code: 'TRY', symbol: '₺', decimals: 2 },
    EUR: { code: 'EUR', symbol: '€', decimals: 2 },
    USD: { code: 'USD', symbol: '$', decimals: 2 },
    GBP: { code: 'GBP', symbol: '£', decimals: 2 },
    JPY: { code: 'JPY', symbol: '¥', decimals: 0 }
  };

  var fxState = {
    currency: (fxCurrencies[readPrefs().currency] ? readPrefs().currency : 'TRY'),
    rates: null,
    apiDate: '',
    lastFetchTime: '',
    isFetching: false,
    autoRefresh: true,
    countdown: FX_REFRESH_INTERVAL,
    statusType: '',
    statusKey: ''
  };

  function getLocaleTag() {
    if (currentLang === 'en') return 'en-US';
    if (currentLang === 'ja') return 'ja-JP';
    return 'tr-TR';
  }

  function getActiveRateInfo(requestedCode) {
    var code = fxCurrencies[requestedCode] ? requestedCode : 'EUR';
    if (code === 'EUR') {
      return { code: 'EUR', rate: 1, isFallbackEur: false };
    }
    if (fxState.rates && typeof fxState.rates[code] === 'number' && fxState.rates[code] > 0) {
      return { code: code, rate: fxState.rates[code], isFallbackEur: false };
    }
    return { code: 'EUR', rate: 1, isFallbackEur: true };
  }

  function formatCurrencyValue(eurAmount, targetCode) {
    var info = getActiveRateInfo(targetCode);
    var meta = fxCurrencies[info.code] || fxCurrencies.EUR;
    var converted = eurAmount * info.rate;
    var formattedNumber;
    try {
      formattedNumber = new Intl.NumberFormat(getLocaleTag(), {
        minimumFractionDigits: meta.decimals,
        maximumFractionDigits: meta.decimals
      }).format(converted);
    } catch (e) {
      formattedNumber = converted.toFixed(meta.decimals);
    }
    return {
      text: meta.symbol + formattedNumber,
      code: info.code,
      isFallbackEur: info.isFallbackEur
    };
  }

  function updateServiceCardRates() {
    var rateEls = document.querySelectorAll('[data-service-rate]');
    if (!rateEls.length) return;
    rateEls.forEach(function(el) {
      var key = el.getAttribute('data-service-rate');
      var svc = serviceRates[key];
      if (!svc) return;
      var baseFmt = formatCurrencyValue(svc.base, fxState.currency);
      var perKgFmt = formatCurrencyValue(svc.perKg, fxState.currency);
      el.textContent = tr('fx.card.rate', {
        base: baseFmt.text,
        perKg: perKgFmt.text
      });
    });
  }

  function renderQuoteResultBox(resultEl, data) {
    if (!resultEl || !data) return;
    var rate = serviceRates[data.serviceKey] || serviceRates.express;
    var estimatedCostEur = rate.base + (data.weight * rate.perKg);
    var priceInfo = formatCurrencyValue(estimatedCostEur, fxState.currency);
    var serviceTitle = tr(rate.titleKey);
    var summaryText = tr('quote.res.summary', {
      origin: '<strong>' + escapeHTML(data.origin) + '</strong>',
      dest: '<strong>' + escapeHTML(data.destination) + '</strong>',
      weight: data.weight,
      service: escapeHTML(serviceTitle)
    });

    var equivHtml = '';
    if (priceInfo.code !== 'EUR') {
      equivHtml = '<div class="quote-eur-equiv">' +
        tr('fx.quote.eurEquiv', { eur: estimatedCostEur.toFixed(2) }) +
      '</div>';
    } else if (fxState.currency !== 'EUR' && priceInfo.isFallbackEur) {
      equivHtml = '<div class="quote-eur-equiv">' + tr('fx.quote.fallbackNote') + '</div>';
    }

    resultEl.innerHTML = '<div class="quote-success">' +
      '<div class="quote-price-tag">' + tr('quote.res.label') + ' <strong>' + escapeHTML(priceInfo.text) + '</strong></div>' +
      equivHtml +
      '<p class="quote-summary">' + summaryText + '</p>' +
      '<p class="quote-note">' + tr('quote.res.note') + '</p>' +
    '</div>';
    resultEl.style.display = 'block';
  }

  function rerenderActiveQuotes() {
    document.querySelectorAll('.quote-result-box').forEach(function(box) {
      if (box._lastQuoteData && box.style.display !== 'none') {
        renderQuoteResultBox(box, box._lastQuoteData);
      }
    });
  }

  function renderFxBars() {
    var bars = document.querySelectorAll('.js-fx-bar');
    if (!bars.length) return;

    var rateText = '1 EUR = ...';
    if (fxState.currency === 'EUR') {
      rateText = '1 EUR = 1.00 EUR';
    } else if (fxState.rates && typeof fxState.rates[fxState.currency] === 'number') {
      var decimals = fxState.currency === 'JPY' ? 2 : 4;
      rateText = '1 EUR = ' + fxState.rates[fxState.currency].toFixed(decimals) + ' ' + fxState.currency;
    } else if (fxState.statusType === 'error') {
      rateText = '1 EUR = €1.00 (EUR)';
    }

    var autoLabelText;
    if (fxState.isFetching) {
      autoLabelText = tr('fx.auto.fetching');
    } else if (fxState.autoRefresh) {
      autoLabelText = tr('fx.auto.on', { sec: fxState.countdown });
    } else {
      autoLabelText = tr('fx.auto.off');
    }

    bars.forEach(function(bar) {
      var sel = bar.querySelector('.js-fx-currency');
      if (sel && sel.value !== fxState.currency) {
        sel.value = fxState.currency;
      }

      var pill = bar.querySelector('.js-fx-rate-pill');
      if (pill) pill.textContent = rateText;

      var autoBtn = bar.querySelector('.js-fx-auto');
      var autoLbl = bar.querySelector('.js-fx-auto-label');
      if (autoBtn) {
        autoBtn.classList.toggle('is-active', fxState.autoRefresh);
        autoBtn.setAttribute('aria-pressed', fxState.autoRefresh ? 'true' : 'false');
      }
      if (autoLbl) autoLbl.textContent = autoLabelText;

      var refreshBtn = bar.querySelector('.js-fx-refresh');
      if (refreshBtn) refreshBtn.disabled = fxState.isFetching;

      var statusEl = bar.querySelector('.js-fx-status');
      if (statusEl) {
        if (fxState.statusKey && fxState.statusType) {
          statusEl.textContent = tr(fxState.statusKey);
          statusEl.className = 'fx-status js-fx-status visible ' + fxState.statusType;
        } else {
          statusEl.textContent = '';
          statusEl.className = 'fx-status js-fx-status';
        }
      }

      var apiTimeEl = bar.querySelector('.js-fx-api-time');
      if (apiTimeEl) {
        apiTimeEl.textContent = fxState.apiDate ? tr('fx.meta.apiDate', { date: fxState.apiDate }) : '';
      }

      var fetchTimeEl = bar.querySelector('.js-fx-fetch-time');
      if (fetchTimeEl) {
        fetchTimeEl.textContent = fxState.lastFetchTime ? tr('fx.meta.lastUpdate', { time: fxState.lastFetchTime }) : '';
      }
    });
  }

  function refreshFxLanguageUI() {
    if (!fxState) return;
    renderFxBars();
    updateServiceCardRates();
    rerenderActiveQuotes();
  }

  function syncCurrencyFromPrefs(code) {
    if (!fxState || !fxCurrencies) return;
    if (fxCurrencies[code] && fxState.currency !== code) {
      fxState.currency = code;
      refreshFxLanguageUI();
    }
  }

  function setCurrency(code, persist) {
    if (!fxCurrencies[code]) return;
    fxState.currency = code;
    if (persist !== false) {
      writePrefs({ currency: code });
    }
    refreshFxLanguageUI();
  }

  function formatApiDateLabel(rawDateStr) {
    if (!rawDateStr) return '';
    var d = new Date(rawDateStr);
    if (isNaN(d.getTime())) return String(rawDateStr);
    return d.toISOString().slice(0, 10);
  }

  function fetchJsonWithTimeout(url, timeoutMs) {
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timerId = controller ? setTimeout(function() { controller.abort(); }, timeoutMs) : null;
    var options = { cache: 'no-store' };
    if (controller) options.signal = controller.signal;

    return fetch(url, options)
      .then(function(response) {
        if (timerId) clearTimeout(timerId);
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .catch(function(err) {
        if (timerId) clearTimeout(timerId);
        throw err;
      });
  }

  function parsePrimaryApi(data) {
    if (!data || data.result !== 'success' || !data.rates || typeof data.rates.TRY !== 'number') {
      throw new Error('Invalid primary API payload');
    }
    return {
      rates: data.rates,
      apiDate: formatApiDateLabel(data.time_last_update_utc)
    };
  }

  function parseFallbackApi(data) {
    if (!data || !data.rates || typeof data.rates.TRY !== 'number') {
      throw new Error('Invalid fallback API payload');
    }
    var normalized = Object.assign({ EUR: 1 }, data.rates);
    return {
      rates: normalized,
      apiDate: data.date || ''
    };
  }

  function fetchExchangeRates(showLoading) {
    if (fxState.isFetching) return Promise.resolve();
    fxState.isFetching = true;
    if (showLoading) {
      fxState.statusType = 'loading';
      fxState.statusKey = 'fx.status.loading';
    }
    renderFxBars();

    return fetchJsonWithTimeout(FX_PRIMARY_API, 4000)
      .then(parsePrimaryApi)
      .catch(function() {
        return fetchJsonWithTimeout(FX_FALLBACK_API, 4000).then(parseFallbackApi);
      })
      .then(function(parsed) {
        fxState.rates = parsed.rates;
        fxState.apiDate = parsed.apiDate;
        try {
          fxState.lastFetchTime = new Date().toLocaleTimeString(getLocaleTag(), {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          });
        } catch (e) {
          fxState.lastFetchTime = new Date().toTimeString().slice(0, 8);
        }
        fxState.statusType = '';
        fxState.statusKey = '';
      })
      .catch(function() {
        fxState.statusType = 'error';
        fxState.statusKey = fxState.rates ? 'fx.status.staleError' : 'fx.status.error';
      })
      .finally(function() {
        fxState.isFetching = false;
        fxState.countdown = FX_REFRESH_INTERVAL;
        refreshFxLanguageUI();
      });
  }

  function setupQuoteForm(config) {
    var form = document.getElementById(config.formId);
    if (!form) return;

    var nameEl = document.getElementById(config.nameId);
    var emailEl = document.getElementById(config.emailId);
    var originEl = document.getElementById(config.originId);
    var destEl = document.getElementById(config.destId);
    var serviceEl = document.getElementById(config.serviceId);
    var weightEl = document.getElementById(config.weightId);
    var feedbackEl = document.getElementById(config.feedbackId);
    var resultEl = document.getElementById(config.resultId);

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      clearFormErrors(form);
      hideFormFeedback(feedbackEl);

      var name = nameEl ? nameEl.value.trim() : '';
      var email = emailEl ? emailEl.value.trim() : '';
      var origin = originEl ? originEl.value.trim() : '';
      var destination = destEl ? destEl.value.trim() : '';
      var serviceKey = serviceEl ? serviceEl.value : 'express';
      var weight = weightEl ? parseFloat(weightEl.value) : NaN;

      var errors = [];
      if (name.length < 2) {
        errors.push(tr('err.nameMin'));
        markInputError(nameEl);
      }
      if (!isValidEmail(email)) {
        errors.push(tr('err.emailInvalid'));
        markInputError(emailEl);
      }
      if (origin.length < 2) {
        errors.push(tr('err.originEmpty'));
        markInputError(originEl);
      }
      if (destination.length < 2) {
        errors.push(tr('err.destEmpty'));
        markInputError(destEl);
      }
      if (isNaN(weight) || weight <= 0) {
        errors.push(tr('err.weightInvalid'));
        markInputError(weightEl);
      }

      if (errors.length > 0) {
        if (resultEl) {
          resultEl.style.display = 'none';
          resultEl._lastQuoteData = null;
        }
        showFormFeedback(feedbackEl, 'error', errors.join(' '));
        return;
      }

      if (resultEl) {
        resultEl._lastQuoteData = {
          origin: origin,
          destination: destination,
          serviceKey: serviceKey,
          weight: weight
        };
        renderQuoteResultBox(resultEl, resultEl._lastQuoteData);
      }
    });
  }

  // Teklif penceresi ve teklif sayfası işlemleri
  const quoteModal = document.getElementById('quoteModal');
  const quoteModalClose = document.getElementById('quoteModalClose');
  const openQuoteBtn = document.getElementById('openQuoteBtn');
  const quoteForm = document.getElementById('quoteForm');
  const quoteResult = document.getElementById('quoteResult');
  const quoteFeedback = document.getElementById('quoteFeedback');

  function openQuote() {
    if (quoteModal) {
      quoteModal.classList.add('active');
      document.body.classList.add('modal-open');
      if (quoteResult) {
        quoteResult.style.display = 'none';
        quoteResult._lastQuoteData = null;
      }
      if (quoteForm) {
        quoteForm.reset();
        clearFormErrors(quoteForm);
      }
      if (typeof prefillUserFields === 'function' && typeof getActiveSession === 'function') {
        prefillUserFields(getActiveSession());
      }
      hideFormFeedback(quoteFeedback);
      fxState.countdown = FX_REFRESH_INTERVAL;
      refreshFxLanguageUI();
      if (!fxState.rates || fxState.statusType === 'error') {
        fetchExchangeRates(true);
      }
    }
  }

  function isFxActiveOnScreen() {
    if (document.querySelector('.fx-bar:not(.fx-bar-compact)')) return true;
    return Boolean(quoteModal && quoteModal.classList.contains('active'));
  }

  function initFxEngine() {
    var bars = document.querySelectorAll('.js-fx-bar');
    if (!bars.length) return;

    bars.forEach(function(bar) {
      var sel = bar.querySelector('.js-fx-currency');
      if (sel) {
        sel.addEventListener('change', function() {
          setCurrency(sel.value, true);
        });
      }

      var autoBtn = bar.querySelector('.js-fx-auto');
      if (autoBtn) {
        autoBtn.addEventListener('click', function() {
          fxState.autoRefresh = !fxState.autoRefresh;
          fxState.countdown = FX_REFRESH_INTERVAL;
          renderFxBars();
          if (fxState.autoRefresh) {
            fetchExchangeRates(true);
          }
        });
      }

      var refreshBtn = bar.querySelector('.js-fx-refresh');
      if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
          fxState.countdown = FX_REFRESH_INTERVAL;
          fetchExchangeRates(true);
        });
      }
    });

    refreshFxLanguageUI();
    fetchExchangeRates(true);

    setInterval(function() {
      if (!fxState.autoRefresh || document.hidden || fxState.isFetching) return;
      if (!isFxActiveOnScreen()) return;

      fxState.countdown -= 1;
      if (fxState.countdown <= 0) {
        fxState.countdown = FX_REFRESH_INTERVAL;
        fetchExchangeRates(false);
      } else {
        renderFxBars();
      }
    }, 1000);

    document.addEventListener('visibilitychange', function() {
      if (!document.hidden && fxState.autoRefresh && isFxActiveOnScreen()) {
        fxState.countdown = FX_REFRESH_INTERVAL;
        fetchExchangeRates(false);
      }
    });
  }

  initFxEngine();

  function closeQuote() {
    if (quoteModal) {
      quoteModal.classList.remove('active');
      document.body.classList.remove('modal-open');
    }
  }

  if (openQuoteBtn) {
    openQuoteBtn.addEventListener('click', function(e) {
      var pageCalc = document.getElementById('quoteCalculatorSection');
      if (pageCalc) {
        e.preventDefault();
        pageCalc.scrollIntoView({ behavior: 'smooth' });
      } else if (quoteModal) {
        e.preventDefault();
        openQuote();
      }
    });
  }

  document.querySelectorAll('a[href="#quote"]').forEach(function(el) {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      openQuote();
    });
  });

  if (quoteModalClose && quoteModal) {
    quoteModalClose.addEventListener('click', closeQuote);
    quoteModal.addEventListener('click', function(e) {
      if (e.target === quoteModal) closeQuote();
    });
  }

  setupQuoteForm({
    formId: 'quoteForm',
    nameId: 'quoteName',
    emailId: 'quoteEmail',
    originId: 'quoteOrigin',
    destId: 'quoteDestination',
    serviceId: 'quoteService',
    weightId: 'quoteWeight',
    feedbackId: 'quoteFeedback',
    resultId: 'quoteResult'
  });

  setupQuoteForm({
    formId: 'pageQuoteForm',
    nameId: 'pQuoteName',
    emailId: 'pQuoteEmail',
    originId: 'pQuoteOrigin',
    destId: 'pQuoteDestination',
    serviceId: 'pQuoteService',
    weightId: 'pQuoteWeight',
    feedbackId: 'pQuoteFeedback',
    resultId: 'pQuoteResult'
  });

  var serviceCards = document.querySelectorAll('.service-card[data-service]');
  var pageServiceSelect = document.getElementById('pQuoteService');

  function selectServiceCard(serviceName) {
    if (!serviceCards.length) return;
    serviceCards.forEach(function(card) {
      card.classList.toggle('selected', card.dataset.service === serviceName);
    });
    if (pageServiceSelect && serviceRates[serviceName]) {
      pageServiceSelect.value = serviceName;
    }
  }

  if (serviceCards.length && pageServiceSelect) {
    serviceCards.forEach(function(card) {
      card.addEventListener('click', function() {
        selectServiceCard(card.dataset.service);
        var calcSection = document.getElementById('quoteCalculatorSection');
        if (calcSection) calcSection.scrollIntoView({ behavior: 'smooth' });
      });
    });

    pageServiceSelect.addEventListener('change', function() {
      selectServiceCard(pageServiceSelect.value);
    });

    var urlParams = new URLSearchParams(window.location.search);
    var requestedService = urlParams.get('service');
    if (requestedService && serviceRates[requestedService]) {
      selectServiceCard(requestedService);
    }
  }

  // Giriş, kayıt ve iletişim formları
  var AUTH_USERS_KEY = 'arel_users_v1';
  var AUTH_SESSION_KEY = 'arel_session_v1';
  var AUTH_REMEMBER_EMAIL_KEY = 'arel_remember_email';

  var loginModal = document.getElementById('loginModal');
  var loginModalClose = document.getElementById('loginModalClose');
  var registerModal = document.getElementById('registerModal');
  var registerModalClose = document.getElementById('registerModalClose');

  var openLoginBtn = document.getElementById('openLoginBtn');
  var openRegisterBtn = document.getElementById('openRegisterBtn');
  var mobileLoginBtn = document.getElementById('mobileLoginBtn');
  var mobileRegisterBtn = document.getElementById('mobileRegisterBtn');
  var switchToRegister = document.getElementById('switchToRegister');
  var switchToLogin = document.getElementById('switchToLogin');

  function getRegisteredUsers() {
    try {
      var raw = localStorage.getItem(AUTH_USERS_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function saveRegisteredUsers(users) {
    try {
      localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
    } catch (e) {}
  }

  function getActiveSession() {
    try {
      var fromLocal = localStorage.getItem(AUTH_SESSION_KEY);
      if (fromLocal) return JSON.parse(fromLocal);
    } catch (e) {}
    try {
      var fromSession = sessionStorage.getItem(AUTH_SESSION_KEY);
      if (fromSession) return JSON.parse(fromSession);
    } catch (e) {}
    return null;
  }

  function saveActiveSession(user, remember) {
    var sessionData = {
      name: user.name,
      email: user.email,
      company: user.company || ''
    };
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
      sessionStorage.removeItem(AUTH_SESSION_KEY);
      if (remember) {
        localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionData));
        localStorage.setItem(AUTH_REMEMBER_EMAIL_KEY, user.email);
      } else {
        sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionData));
        localStorage.removeItem(AUTH_REMEMBER_EMAIL_KEY);
      }
    } catch (e) {}
  }

  function clearActiveSession() {
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch (e) {}
  }

  function prefillUserFields(session) {
    if (!session) return;
    [
      ['quoteName', 'quoteEmail'],
      ['pQuoteName', 'pQuoteEmail'],
      ['contactName', 'contactEmail']
    ].forEach(function(pair) {
      var nameInput = document.getElementById(pair[0]);
      var emailInput = document.getElementById(pair[1]);
      if (nameInput && !nameInput.value.trim()) nameInput.value = session.name;
      if (emailInput && !emailInput.value.trim()) emailInput.value = session.email;
    });
  }

  function updateAuthUI() {
    if (typeof AUTH_SESSION_KEY === 'undefined') return;
    var session = getActiveSession();

    if (openLoginBtn) {
      var loginIcon = openLoginBtn.querySelector('svg');
      openLoginBtn.classList.toggle('is-logged-in', Boolean(session));
      openLoginBtn.textContent = '\u00a0' + (session ? session.name : tr('nav.signin'));
      if (loginIcon) openLoginBtn.insertBefore(loginIcon, openLoginBtn.firstChild);
    }

    if (openRegisterBtn) {
      openRegisterBtn.classList.toggle('is-logout', Boolean(session));
      openRegisterBtn.textContent = session ? tr('nav.logout') : tr('nav.register');
    }

    if (mobileLoginBtn) {
      mobileLoginBtn.textContent = session ? session.name : tr('nav.signin');
    }

    if (mobileRegisterBtn) {
      mobileRegisterBtn.textContent = session ? tr('nav.logout') : tr('nav.register');
    }

    prefillUserFields(session);
  }

  function logoutUser() {
    clearActiveSession();
    updateAuthUI();
    closeMobileMenuIfOpen();
  }

  function closeMobileMenuIfOpen() {
    if (navMenu && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      if (mobileOverlay) mobileOverlay.classList.remove('active');
      if (navHamburger) navHamburger.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  }

  function openLogin(e) {
    if (e) e.preventDefault();
    if (registerModal) registerModal.classList.remove('active');
    if (loginModal) {
      var form = document.getElementById('loginForm');
      clearFormErrors(form);
      hideFormFeedback(document.getElementById('loginFeedback'));
      var emailEl = document.getElementById('loginEmail');
      var passEl = document.getElementById('loginPassword');
      var rememberEl = document.getElementById('loginRemember');
      if (passEl) passEl.value = '';
      try {
        var remembered = localStorage.getItem(AUTH_REMEMBER_EMAIL_KEY);
        if (remembered && emailEl && !emailEl.value.trim()) {
          emailEl.value = remembered;
        }
        if (rememberEl) rememberEl.checked = Boolean(remembered);
      } catch (err) {}
      loginModal.classList.add('active');
      document.body.classList.add('modal-open');
    }
    closeMobileMenuIfOpen();
  }

  function openRegister(e) {
    if (e) e.preventDefault();
    if (loginModal) loginModal.classList.remove('active');
    if (registerModal) {
      clearFormErrors(document.getElementById('registerForm'));
      hideFormFeedback(document.getElementById('registerFeedback'));
      registerModal.classList.add('active');
      document.body.classList.add('modal-open');
    }
    closeMobileMenuIfOpen();
  }

  function closeLogin() {
    if (loginModal) loginModal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  function closeRegister() {
    if (registerModal) registerModal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  if (openLoginBtn) {
    openLoginBtn.addEventListener('click', function(e) {
      if (getActiveSession()) {
        e.preventDefault();
        return;
      }
      openLogin(e);
    });
  }
  if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener('click', function(e) {
      if (getActiveSession()) {
        e.preventDefault();
        closeMobileMenuIfOpen();
        return;
      }
      openLogin(e);
    });
  }
  if (openRegisterBtn) {
    openRegisterBtn.addEventListener('click', function(e) {
      if (getActiveSession()) {
        e.preventDefault();
        logoutUser();
        return;
      }
      openRegister(e);
    });
  }
  if (mobileRegisterBtn) {
    mobileRegisterBtn.addEventListener('click', function(e) {
      if (getActiveSession()) {
        e.preventDefault();
        logoutUser();
        return;
      }
      openRegister(e);
    });
  }
  if (switchToRegister) switchToRegister.addEventListener('click', openRegister);
  if (switchToLogin) switchToLogin.addEventListener('click', openLogin);

  if (loginModalClose) loginModalClose.addEventListener('click', closeLogin);
  if (loginModal) loginModal.addEventListener('click', function(e) {
    if (e.target === loginModal) closeLogin();
  });

  if (registerModalClose) registerModalClose.addEventListener('click', closeRegister);
  if (registerModal) registerModal.addEventListener('click', function(e) {
    if (e.target === registerModal) closeRegister();
  });

  // Giriş Formu Doğrulama
  var loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      clearFormErrors(loginForm);
      var emailEl = document.getElementById('loginEmail');
      var passEl = document.getElementById('loginPassword');
      var rememberEl = document.getElementById('loginRemember');
      var feedbackEl = document.getElementById('loginFeedback');

      var email = emailEl ? emailEl.value.trim().toLowerCase() : '';
      var password = passEl ? passEl.value : '';
      var remember = Boolean(rememberEl && rememberEl.checked);
      var errors = [];

      if (!isValidEmail(email)) {
        errors.push(tr('err.emailInvalid'));
        markInputError(emailEl);
      }
      if (password.length < 8) {
        errors.push(tr('err.loginPass'));
        markInputError(passEl);
      }

      if (errors.length > 0) {
        showFormFeedback(feedbackEl, 'error', errors.join(' '));
        return;
      }

      var users = getRegisteredUsers();
      var matchedUser = users.find(function(u) {
        return u.email === email;
      });

      if (!matchedUser) {
        markInputError(emailEl);
        showFormFeedback(feedbackEl, 'error', tr('err.userNotFound'));
        return;
      }

      if (matchedUser.password !== password) {
        markInputError(passEl);
        showFormFeedback(feedbackEl, 'error', tr('err.wrongPassword'));
        return;
      }

      saveActiveSession(matchedUser, remember);
      updateAuthUI();
      showFormFeedback(feedbackEl, 'success', tr('ok.login', { name: matchedUser.name }));
      setTimeout(function() {
        closeLogin();
      }, 900);
    });
  }

  // Kayıt Formu Doğrulama
  var registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      clearFormErrors(registerForm);
      var nameEl = document.getElementById('regName');
      var emailEl = document.getElementById('regEmail');
      var phoneEl = document.getElementById('regPhone');
      var companyEl = document.getElementById('regCompany');
      var passEl = document.getElementById('regPassword');
      var passConfirmEl = document.getElementById('regPasswordConfirm');
      var termsEl = document.getElementById('regTerms');
      var feedbackEl = document.getElementById('registerFeedback');

      var name = nameEl ? nameEl.value.trim() : '';
      var email = emailEl ? emailEl.value.trim().toLowerCase() : '';
      var phone = phoneEl ? phoneEl.value.trim() : '';
      var company = companyEl ? companyEl.value.trim() : '';
      var password = passEl ? passEl.value : '';
      var passwordConfirm = passConfirmEl ? passConfirmEl.value : '';
      var errors = [];

      if (name.length < 2) {
        errors.push(tr('err.nameMin'));
        markInputError(nameEl);
      }
      if (!isValidEmail(email)) {
        errors.push(tr('err.emailInvalid'));
        markInputError(emailEl);
      }
      if (phone && !isValidPhone(phone)) {
        errors.push(tr('err.phoneInvalid'));
        markInputError(phoneEl);
      }
      if (password.length < 8) {
        errors.push(tr('err.regPass'));
        markInputError(passEl);
      }
      if (password !== passwordConfirm) {
        errors.push(tr('err.regPassMatch'));
        markInputError(passConfirmEl);
      }
      if (termsEl && !termsEl.checked) {
        errors.push(tr('err.regTerms'));
      }

      if (errors.length > 0) {
        showFormFeedback(feedbackEl, 'error', errors.join(' '));
        return;
      }

      var users = getRegisteredUsers();
      var exists = users.some(function(u) {
        return u.email === email;
      });
      if (exists) {
        markInputError(emailEl);
        showFormFeedback(feedbackEl, 'error', tr('err.emailExists'));
        return;
      }

      users.push({
        name: name,
        email: email,
        phone: phone,
        company: company,
        password: password,
        createdAt: new Date().toISOString()
      });
      saveRegisteredUsers(users);

      var loginEmailEl = document.getElementById('loginEmail');
      if (loginEmailEl) loginEmailEl.value = email;

      showFormFeedback(feedbackEl, 'success', tr('ok.register', { name: name }));
      registerForm.reset();
    });
  }

  updateAuthUI();

  // İletişim Formu Doğrulama (iletisim.html)
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      clearFormErrors(contactForm);
      var nameEl = document.getElementById('contactName');
      var emailEl = document.getElementById('contactEmail');
      var msgEl = document.getElementById('contactMessage');
      var feedbackEl = document.getElementById('contactFeedback');

      var name = nameEl ? nameEl.value.trim() : '';
      var email = emailEl ? emailEl.value.trim() : '';
      var message = msgEl ? msgEl.value.trim() : '';
      var errors = [];

      if (name.length < 2) {
        errors.push(tr('err.nameMin'));
        markInputError(nameEl);
      }
      if (!isValidEmail(email)) {
        errors.push(tr('err.emailInvalid'));
        markInputError(emailEl);
      }
      if (message.length < 10) {
        errors.push(tr('err.contactMsg'));
        markInputError(msgEl);
      }

      if (errors.length > 0) {
        showFormFeedback(feedbackEl, 'error', errors.join(' '));
        return;
      }

      showFormFeedback(feedbackEl, 'success', tr('ok.contact', { name: name }));
      contactForm.reset();
    });
  }

  // ESC tuşuna basıldığında açık pencereleri kapat
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (trackingModal && trackingModal.classList.contains('active')) {
        trackingModal.classList.remove('active');
        document.body.classList.remove('modal-open');
      }
      if (quoteModal && quoteModal.classList.contains('active')) {
        closeQuote();
      }
      if (loginModal && loginModal.classList.contains('active')) {
        closeLogin();
      }
      if (registerModal && registerModal.classList.contains('active')) {
        closeRegister();
      }
    }
  });

});
