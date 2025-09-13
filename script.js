/* بسيط، قابل للتعديل والتوسيع
   - يدير تبديل اللغة
   - يتحقق من صحة النموذج محلياً ثم يعرض رسالة (يمكن ربطه بخادم لاحقاً)
   - يضع سنة تلقائية في الفوتر
*/

const translations = {
  ar: {
    title: "حوض مولي لإصلاح السفن",
    tagline: "خبرة واحترافية في بناء السفن وصيانتها",
    contact: "اتصل بنا",
    hero_h: "بناء السفن — إصلاحها — صيانتها",
    hero_p: "مشروع وطني لتقديم خدمات متكاملة لبناء وصيانة السفن بالمواصفات الدولية.",
    get_quote: "اطلب عرضًا",
    services_h: "خدماتنا",
    s1_h: "بناء سفن جديدة",
    s1_p: "تصميم وتصنيع سفن ركاب وشحن وصيد بمواصفات متقدمة.",
    s2_h: "صيانة وإصلاح",
    s2_p: "صيانة محركات، هياكل، أنظمة كهربائية وأنظمة ملاحة.",
    s3_h: "خدمات تركيب وتجهيز",
    s3_p: "تجهيزات السلامة، نظام اتصالات، وأنظمة تحميل/تفريغ.",
    gallery_h: "صور من الورشة",
    port_h: "ميناء انجاكو — Ndiago Port",
    port_note: "",
    contact_h: "اترك معلوماتك — اتصل بنا",
    label_name: "الاسم الكامل",
    label_phone: "الهاتف / واتساب",
    label_email: "البريد الإلكتروني",
    label_service: "الخدمة المطلوبة",
    opt_construction: "بناء سفينة",
    opt_repair: "صيانة / إصلاح",
    opt_equipment: "تجهيزات",
    opt_other: "أخرى",
    label_message: "ملاحظات / وصف المشروع",
    label_attach: "إرفاق ملف (مخططات/صور)",
    submit: "أرسل",
    reset: "إعادة"
  },
  en: {
    title: "Shipbuilding & Maintenance Workshop",
    tagline: "Expertise in building and repairing vessels",
    contact: "Contact",
    hero_h: "Build — Repair — Maintain",
    hero_p: "Comprehensive shipbuilding & maintenance services to international standards.",
    get_quote: "Get a quote",
    services_h: "Our services",
    s1_h: "New ship construction",
    s1_p: "Design and build cargo, passenger and fishing vessels.",
    s2_h: "Maintenance & Repair",
    s2_p: "Engine, hull, electrical and navigation systems maintenance.",
    s3_h: "Fitting & Equipment",
    s3_p: "Safety equipment, communications, loading/unloading systems.",
    gallery_h: "Workshop photos",
    port_h: "Ndiago Port",
    port_note: "Replace the iframe src with an actual Google Maps embed link.",
    contact_h: "Leave your details — Customer form",
    label_name: "Full name",
    label_phone: "Phone / WhatsApp",
    label_email: "Email",
    label_service: "Service required",
    opt_construction: "Construction",
    opt_repair: "Repair",
    opt_equipment: "Equipment",
    opt_other: "Other",
    label_message: "Notes / Project description",
    label_attach: "Attachment (plans / images)",
    submit: "Send",
    reset: "Reset"
  },
  fr: {
    title: "Chantier Naval de Mouly",
    tagline: "Expertise en construction et maintenance navale",
    contact: "Contact",
    hero_h: "Construire — Réparer — Entretenir",
    hero_p: "Services complets de construction et maintenance navale aux normes internationales.",
    get_quote: "Demander un devis",
    services_h: "Nos services",
    s1_h: "Construction de navires",
    s1_p: "Conception et fabrication de navires de charge, passagers et de pêche.",
    s2_h: "Entretien et réparation",
    s2_p: "Entretien moteurs, coque, systèmes électriques et de navigation.",
    s3_h: "Équipements",
    s3_p: "Équipements de sécurité, communications, systèmes de chargement/déchargement.",
    gallery_h: "Photos de l'atelier",
    port_h: "Port de Ndiago",
    port_note: "Remplacez l'iframe src par le lien d'intégration Google Maps.",
    contact_h: "Laissez vos coordonnées — Formulaire client",
    label_name: "Nom complet",
    label_phone: "Téléphone / WhatsApp",
    label_email: "E-mail",
    label_service: "Service demandé",
    opt_construction: "Construction",
    opt_repair: "Réparation",
    opt_equipment: "Équipement",
    opt_other: "Autre",
    label_message: "Remarques / Description du projet",
    label_attach: "Pièce jointe (plans / images)",
    submit: "Envoyer",
    reset: "Réinitialiser"
  },
  es: {
    title: "Taller de Construcción y Mantenimiento Naval",
    tagline: "Experiencia en construcción y reparación de buques",
    contact: "Contacto",
    hero_h: "Construir — Reparar — Mantener",
    hero_p: "Servicios integrales de construcción y mantenimiento naval según estándares internacionales.",
    get_quote: "Solicitar presupuesto",
    services_h: "Nuestros servicios",
    s1_h: "Construcción de buques",
    s1_p: "Diseño y fabricación de buques de carga, pasajeros y pesca.",
    s2_h: "Mantenimiento y reparación",
    s2_p: "Mantenimiento de motores, casco, sistemas eléctricos y navegación.",
    s3_h: "Equipos e instalaciones",
    s3_p: "Equipos de seguridad, comunicaciones, sistemas de carga/descarga.",
    gallery_h: "Fotos del taller",
    port_h: "Puerto de Ndiago",
    port_note: "Reemplace el src del iframe con el enlace embed de Google Maps.",
    contact_h: "Deje sus datos — Formulario de clientes",
    label_name: "Nombre completo",
    label_phone: "Teléfono / WhatsApp",
    label_email: "Correo electrónico",
    label_service: "Servicio solicitado",
    opt_construction: "Construcción",
    opt_repair: "Reparación",
    opt_equipment: "Equipos",
    opt_other: "Otro",
    label_message: "Notas / Descripción del proyecto",
    label_attach: "Adjuntar archivo (planos / imágenes)",
    submit: "Enviar",
    reset: "Reiniciar"
  }
};

function applyTranslations(lang = 'ar'){
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // direction: العربية -> rtl, else ltr
  if(lang === 'ar') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // سنة في الفوتر
  document.getElementById('year').textContent = new Date().getFullYear();

  // تعيين اللغة الافتراضية
  const langSelect = document.getElementById('langSelect');
  const savedLang = localStorage.getItem('siteLang') || 'ar';
  langSelect.value = savedLang;
  applyTranslations(savedLang);

  langSelect.addEventListener('change', (e) => {
    const lang = e.target.value;
    localStorage.setItem('siteLang', lang);
    applyTranslations(lang);
  });

  // زر فتح قسم الاتصال
  document.getElementById('contactBtn').addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({behavior:'smooth'});
  });

  // إعداد خريطة ميناء انجاكو (قابل للتعديل)
  const iframe = document.getElementById('portMap');
  // هنا ضع رابط تضمين Google Maps الحقيقي أو OpenStreetMap.
  // مثال (استبدل داخل علامات الاقتباس بسطر التضمين الصحيح):
  iframe.src = "https://www.google.com/maps?q=Port+Ndiago+Mauritania&output=embed";

  // نموذج الاتصال: تحقق بسيط ثم أرسل (هنا محلي - يمكنك استبداله بإرسال عبر fetch إلى خادم)
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    if(!name || !phone){
      formMsg.textContent = (translations[localStorage.getItem('siteLang') || 'ar'].label_name + " و " + translations[localStorage.getItem('siteLang') || 'ar'].label_phone + " مطلوبان.");
      formMsg.style.color = 'crimson';
      return;
    }

    // هنا تضع الكود لإرسال البيانات إلى الخادم (مثال fetch إلى API)
    // مثال وهمي: حفظ محلياً كـ JSON في نافذة (للاختبار فقط)
    const payload = {
      name, phone, email: form.email.value.trim(), service: form.service.value, message: form.message.value.trim(),
      timestamp: new Date().toISOString()
    };

    console.log("Contact payload:", payload);
    formMsg.textContent = translations[localStorage.getItem('siteLang') || 'ar'].submit + " ✅";
    formMsg.style.color = 'green';
    form.reset();
  });
});

// إخفاء شاشة الترحيب بعد 4 ثوانٍ
setTimeout(() => {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("content").style.display = "block";
}, 2500);
