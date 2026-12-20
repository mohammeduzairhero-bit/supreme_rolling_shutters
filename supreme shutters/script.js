/* ==========================================================================
   SUPREME ROLLING SHUTTERS — main application script (2026 upgrade)
   utils · i18n · motion · calculator · recommendations · forms
   before/after sliders · service map · shutter stage · concept studio
   ========================================================================== */
(function () {
    'use strict';

    /* ────────────────────────────── 1. UTILS ────────────────────────────── */
    var store = {
        get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? (d === undefined ? null : d) : v; } catch (e) { return d === undefined ? null : d; } },
        set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
    };
    function $(sel, root) { return (root || document).querySelector(sel); }
    function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
    var WA_NUMBER = '919894861777';
    var EMAIL = 'supremeshutters777@gmail.com';
    var FOUNDED = 2003;
    var YEARS = Math.max(1, new Date().getFullYear() - FOUNDED);
    var REDUCED = false;
    try { REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
    function waUrl(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
    function inr(n) { return Number(n).toLocaleString('en-IN'); }
    function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

    /* ───────────────────────── 2. GSAP FALLBACK STUB ─────────────────────── */
    if (!window.gsap) {
        var applyStub = function (t, v) {
            if (!t || !v) return;
            var els = typeof t === 'string' ? $$(t) : (t.length !== undefined && !t.nodeType ? Array.prototype.slice.call(t) : [t]);
            els.forEach(function (e) {
                if (!e || !e.style) return;
                if ('opacity' in v) e.style.opacity = v.opacity;
                if ('x' in v || 'y' in v || 'xPercent' in v || 'yPercent' in v) e.style.transform = '';
                if (typeof v.yPercent === 'number' && v.yPercent <= -100) e.style.display = 'none';
                if ('filter' in v) e.style.filter = v.filter;
                if ('width' in v) e.style.width = v.width;
            });
            if (typeof v.onComplete === 'function') setTimeout(v.onComplete, 0);
        };
        var chain = {
            to: function (t, v) { applyStub(t, v); return this; },
            from: function () { return this; },
            fromTo: function (t, f, v) { applyStub(t, v); return this; },
            set: function (t, v) { applyStub(t, v); return this; },
            add: function () { return this; }, call: function () { return this; }, play: function () { return this; }, pause: function () { return this; },
            reverse: function () { return this; }, kill: function () { return this; }, eventCallback: function () { return this; }, progress: function () { return this; }
        };
        window.ScrollTrigger = window.ScrollTrigger || { refresh: function () { }, create: function () { return { kill: function () { } }; } };
        window.gsap = {
            registerPlugin: function () { },
            timeline: function () { return Object.create(chain); },
            to: function (t, v) { applyStub(t, v); return Object.create(chain); },
            from: function () { return Object.create(chain); },
            fromTo: function (t, f, v) { applyStub(t, v); return Object.create(chain); },
            set: function (t, v) { applyStub(t, v); },
            utils: { toArray: function (v) { return typeof v === 'string' ? $$(v) : Array.prototype.slice.call(v || []); } }
        };
    }
    if (!window.ScrollTrigger) window.ScrollTrigger = { refresh: function () { }, create: function () { return { kill: function () { } }; } };
    try { gsap.registerPlugin(ScrollTrigger); } catch (e) { }
    var HAS_GSAP = !!(window.gsap && window.ScrollTrigger && gsap.timeline && gsap.utils && window.GSAP_REAL !== false && typeof gsap.to === 'function' && !window.gsap.__stub);
    /* The stub above also exposes gsap.to, so detect the real library by its version string. */
    HAS_GSAP = !!(window.gsap && window.gsap.version);

    /* ─────────────────────────── 3. I18N (EN ⇄ TA) ───────────────────────── */
    var TA = {
        /* nav & hero */
        "Products": "தயாரிப்புகள்", "Process": "செயல்முறை", "Materials": "பொருட்கள்", "Why Us": "ஏன் நாங்கள்",
        "Price Calc": "விலை கணக்கீடு", "Reviews": "மதிப்புரைகள்", "Compare": "ஒப்பிடுக", "Get Quote": "மேற்கோள் பெறுக",
        "Skip to content": "உள்ளடக்கத்திற்குச் செல்லவும்",
        "EST. 2003 · RAJAPALAYAM & MADURAI & BANGALORE · PAN SOUTH INDIA DISTRIBUTION": "தொடக்கம் 2003 · ராஜபாளையம் & மதுரை & பெங்களூர் · தென்னிந்தியா முழுவதும் விநியோகம்",
        "SUPREME": "சுப்ரீம்", "ROLLING": "ரோலிங்", "SHUTTERS": "ஷட்டர்கள்",
        "Premium motorized & manual rolling shutters — engineered for strength, installed for life. Headquartered in Rajapalayam with a branch in Madurai and Bangalore, distributing all across south india.": "பிரீமியம் மோட்டார் மற்றும் மேனுவல் ரோலிங் ஷட்டர்கள் — வலிமைக்காக வடிவமைக்கப்பட்டு, வாழ்நாள் முழுவதும் நிறுவப்பட்டது. ராஜபாளையத்தில் தலைமையகம் மற்றும் மதுரை, பெங்களூரில் கிளை, தென்னிந்தியா முழுவதும் விநியோகம்.",
        "Get a Free Quote": "இலவச மேற்கோள் பெறுக", "View Products": "தயாரிப்புகளைக் காண்க",
        "Years Active": "செயலில் உள்ள ஆண்டுகள்", "Installations": "நிறுவல்கள்", "Year Warranty": "வருட உத்தரவாதம்",
        /* marquee */
        "Motorized Shutters": "மோட்டார் ஷட்டர்கள்", "Gear Shutters": "கியர் ஷட்டர்கள்", "Manual Shutters": "மேனுவல் ஷட்டர்கள்",
        "GI Grade Steel": "ஜிஐ கிரேடு ஸ்டீல்", "Polycarbonate": "பாலிகார்பனேட்", "5 Year Warranty": "5 வருட உத்தரவாதம்",
        "Rajapalayam HQ": "ராஜபாளையம் தலைமையகம்", "Bangalore Branch": "பெங்களூர் கிளை", "Madurai Branch": "மதுரை கிளை",
        "Pan south india": "தென்னிந்தியா முழுவதும்", "Free Site Visit": "இலவச தள வருகை", "22 Years Expert": "22 ஆண்டுகள் நிபுணத்துவம்",
        /* metrics */
        "Founded": "நிறுவப்பட்டது", "Distribution": "விநியோகம்", "Warranty": "உத்தரவாதம்",
        "Years of uninterrupted service to Rajapalayam & Virudhunagar district": "ராஜபாளையம் & விருதுநகர் மாவட்டத்திற்கு தடையற்ற சேவை",
        "Shutters installed across shops, warehouses, factories & residences": "கடைகள், கிடங்குகள், தொழிற்சாலைகள் & வீடுகள் முழுவதும் நிறுவப்பட்ட ஷட்டர்கள்",
        "south india": "தென்னிந்தியா", "wide": "முழுவதும்",
        "All districts of south india covered — HQ Rajapalayam, Branch Madurai, secondary branch bangalore": "தென்னிந்தியாவின் அனைத்து மாவட்டங்களுக்கும் சேவை — தலைமையகம் ராஜபாளையம், கிளை மதுரை & பெங்களூர்",
        "Full parts & labour warranty — every claim resolved, no exceptions": "உதிரி பாகங்கள் மற்றும் உழைப்புக்கான முழு உத்தரவாதம் — அனைத்து கோரிக்கைகளும் தீர்க்கப்படும்",
        /* showcase */
        "Our Story": "எங்கள் கதை",
        "Established in 2003, Supreme Rolling Shutters was built on a single conviction — that quality fabrication and honest service are inseparable. What began as a modest workshop in Rajapalayam has grown into south india's trusted shutter brand, with a dedicated branch in Madurai , Bangalore and distribution reaching all districts of south india.": "2003 இல் நிறுவப்பட்ட சுப்ரீம் ரோலிங் ஷட்டர்கள், தரமான தயாரிப்பும் நேர்மையான சேவையும் பிரிக்க முடியாதவை என்ற கொள்கையின் கீழ் உருவாக்கப்பட்டது. ராஜபாளையத்தில் ஒரு சிறிய பட்டறையாகத் தொடங்கியது இன்று தென்னிந்தியாவின் நம்பகமான பிராண்டாக வளர்ந்துள்ளது; மதுரை மற்றும் பெங்களூரில் கிளைகளுடன் தென்னிந்தியாவின் அனைத்து மாவட்டங்களையும் சென்றடைகிறது.",
        "Every shutter we manufacture is custom-built — measured on-site, fabricated in our own workshop, installed by our permanent team, and backed by a comprehensive 5-year warranty. No subcontracting. No shortcuts. No compromises.": "நாங்கள் தயாரிக்கும் ஒவ்வொரு ஷட்டரும் அளவீடு செய்யப்பட்டு, எங்களது சொந்த பட்டறையில் வடிவமைக்கப்பட்டு, எங்களது நிரந்தர குழுவால் நிறுவப்படுகிறது. 5 வருட முழு உத்தரவாதத்துடன் வருகிறது. எந்தவொரு வெளிப்பணிகளும் இல்லை, சமரசங்களும் இல்லை.",
        "Supreme Rolling Shutters · Est. 2003, Rajapalayam": "சுப்ரீம் ரோலிங் ஷட்டர்கள் · தொடக்கம் 2003, ராஜபாளையம்",
        "In-House Fabrication": "சொந்த தயாரிப்பு", "Precision Built": "துல்லிய உற்பத்தி",
        "Every shutter is cut, rolled, welded, and quality-checked in our own workshop — not outsourced. This means tighter tolerances, faster turnaround, and accountability at every step of the process.": "ஒவ்வொரு ஷட்டரும் எங்களது சொந்த பட்டறையிலேயே வெட்டப்பட்டு, உருட்டப்பட்டு, பற்றவைக்கப்பட்டு, தரம் சரிபார்க்கப்படுகிறது — வெளி ஆட்களிடம் வழங்கப்படுவதில்லை. இதனால் விரைவான விநியோகம் மற்றும் பொறுப்பு உறுதி செய்யப்படுகிறது.",
        "Permanent Installation Team": "நிரந்தர நிறுவல் குழு", "Skilled Workforce": "திறமையான ஊழியர்கள்",
        "Our installation crew are full-time employees — not day labourers. Trained, experienced, and accountable, they carry the Supreme standard to every job site across the district.": "எங்கள் நிறுவல் குழுவினர் எங்களது முழுநேர ஊழியர்கள் — தற்காலிக தினக்கூலிகள் அல்ல. பயிற்சி பெற்ற மற்றும் பொறுப்புள்ள அவர்கள் மாவட்டம் முழுவதும் சுப்ரீம் தரத்தை வழங்குகிறார்கள்.",
        "Standard 01": "தரம் 01", "Material Integrity": "பொருட்களின் தரம்",
        "We source only certified GI sheet, high-tensile steel, and grade-rated polycarbonate. Every batch is verified before entering our workshop. No recycled offcuts, no inferior substitutions — ever.": "நாங்கள் சான்றளிக்கப்பட்ட ஜிஐ ஷீட், அதிக வலிமை கொண்ட எஃகு மற்றும் தரப்படுத்தப்பட்ட பாலிகார்பனேட் மட்டுமே பயன்படுத்துகிறோம். மறுசுழற்சி செய்யப்பட்ட பொருட்கள் அல்லது தரம் குறைந்த பொருட்கள் என்றும் பயன்படுத்தப்படாது.",
        "Standard 02": "தரம் 02", "Weld Quality": "பற்றவைப்பு தரம்",
        "All structural welds are MIG-finished and inspected for porosity, penetration, and alignment before dispatch. Our shutters withstand decades of daily cycling without structural fatigue.": "அனைத்து கட்டமைப்பு வெல்டிங்குகளும் எம்ஐஜி (MIG) முறையில் முடிக்கப்பட்டு, துல்லியம் சரிபார்க்கப்படுகிறது. எங்களது ஷட்டர்கள் பல தசாப்த கால பயன்பாட்டை தாங்கக்கூடியவை.",
        "Standard 03": "தரம் 03", "Surface Finishing": "மேற்பரப்பு வடிவமைப்பு",
        "All shutters receive anti-rust primer treatment followed by electrostatic powder-coat or enamel paint finishing. Available in custom RAL colours to match your shopfront or brand identity.": "அனைத்து ஷட்டர்களும் துரு எதிர்ப்பு பிரைமர் சிகிச்சையைப் பெறுகின்றன, அதைத் தொடர்ந்து எலக்ட்ரோஸ்டேடிக் பவுடர்-கோட் அல்லது எனாமல் பெயிண்ட் பூச்சு செய்யப்படுகின்றன. உங்கள் கடை முகப்புக்கு ஏற்ப ஆர்ஏஎல் நிறங்களில் கிடைக்கும்.",
        /* section labels */
        "What We Offer": "நாங்கள் வழங்குபவை", "Build Quality": "உற்பத்தி தரம்", "How It Works": "செயல்பாட்டு முறை", "Why Supreme": "ஏன் சுப்ரீம்",
        "Where We Serve": "எங்கள் சேவை பகுதிகள்", "Common Questions": "பொதுவான கேள்விகள்", "Instant Estimate": "உடனடி கணக்கீடு", "Get In Touch": "தொடர்பு கொள்ள",
        "Real Transformations": "உண்மையான மாற்றங்கள்", "Service & Installation": "சேவை & நிறுவல்", "Client Reviews": "வாடிக்கையாளர் மதிப்புரைகள்",
        "Product Comparison": "தயாரிப்பு ஒப்பீடு", "Product Lab": "தயாரிப்பு பரிசோதனைக்கூடம்",
        /* product cards */
        "Fully automated rolling shutters with remote control & switch operation. Ideal for commercial showrooms, warehouses, and large openings where convenience is paramount.": "ரிமோட் கண்ட்ரோல் மற்றும் சுவிட்ச் மூலம் இயக்கப்படும் முழு தானியங்கி ரோலிங் ஷட்டர்கள். வணிக ஷோரூம்கள், கிடங்குகள் மற்றும் பெரிய நுழைவாயில்களுக்கு வசதியானது.",
        "Mechanical gear-driven shutters offering smooth manual operation without electricity dependency. Perfect for shops, garages, and medium-sized openings requiring reliable daily use.": "மின்சாரம் தேவையின்றி மென்மையான கைமுறை இயக்கத்தை வழங்கும் மெக்கானிக்கல் கியர் ஷட்டர்கள். கடைகள், கேரேஜ்கள் மற்றும் தினசரி பயன்பாடுகளுக்கு ஏற்றது.",
        "Normal / Push Shutters": "சாதாரண / புஷ் ஷட்டர்கள்",
        "Classic push-up rolling shutters — cost-effective, durable, and straightforward to operate. Suitable for small shops, storage rooms, and residential applications.": "கிளாசிக் புஷ்-அப் ரோலிங் ஷட்டர்கள் — குறைந்த செலவு, நீடித்த உழைப்பு மற்றும் நேரடியாக இயக்கக்கூடியவை. சிறிய கடைகள் மற்றும் குடியிருப்பு பயன்பாடுகளுக்கு ஏற்றது.",
        "High-Security Shutters": "உயர் பாதுகாப்பு ஷட்டர்கள்",
        "Extra-reinforced shutters with anti-lift locks and tamper-resistant design. Built for banks, jewellery stores, pharmacies, and any premises requiring maximum protection.": "ஆண்டி-லிப்ட் பூட்டுகள் மற்றும் சேதப்படுத்த முடியாத வடிவமைப்புடன் கூடுதல் வலுவூட்டப்பட்ட ஷட்டர்கள். வங்கிகள், நகைக்கடைகள் மற்றும் அதிக பாதுகாப்பு தேவைப்படும் இடங்களுக்கு ஏற்றது.",
        "Polycarbonate Shutters": "பாலிகார்பனேட் ஷட்டர்கள்",
        "Transparent or semi-transparent polycarbonate slat shutters for natural light penetration while maintaining security. Ideal for display windows and showroom fronts.": "பாதுகாப்பைப் பேணுகையில் இயற்கை ஒளி ஊடுருவலுக்கான வெளிப்படையான பாலிகார்பனேட் ஷட்டர்கள். ஷோரூம் முகப்புகளுக்கு மிகவும் சிறந்தது.",
        "Fire-Rated Shutters": "தீ தடுப்பு ஷட்டர்கள்",
        "Steel shutters tested to withstand high temperatures, providing critical fire containment in factories, industrial units, and commercial complexes as per safety norms.": "தொழிற்சாலைகள் மற்றும் வணிக வளாகங்களில் பாதுகாப்பு விதிகளின்படி அதிக வெப்பநிலையைத் தாங்கும் வகையில் சோதிக்கப்பட்ட எஃகு ஷட்டர்கள்.",
        "Remote Control": "ரிமோட் கண்ட்ரோல்", "Auto Reverse": "தானியங்கி நிறுத்தம்", "Timer Option": "டைமர் விருப்பம்", "Silent Motor": "சத்தமில்லா மோட்டார்",
        "No Power Needed": "மின்சாரம் தேவையில்லை", "Smooth Gear Action": "மென்மையான கியர் இயக்கம்", "Heavy Duty": "அதிவேக உழைப்பு", "Low Maintenance": "குறைந்த பராமரிப்பு",
        "Budget Friendly": "பட்ஜெட் நட்பு", "Easy Install": "எளிதான நிறுவல்", "Lightweight Option": "குறைந்த எடை", "All Sizes": "அனைத்து அளவுகள்",
        "Anti-Lift Lock": "எடுக்க முடியாத பூட்டு", "Reinforced Slats": "வலுவூட்டப்பட்ட தடிமன்", "Double-Wall Option": "இரட்டை சுவர் விருப்பம்", "Keyed Cylinder": "உருளை சாவி அமைப்பு",
        "Translucent": "ஒளி ஊடுருவக்கூடியது", "UV Resistant": "யுவி எதிர்ப்பு", "Shatter-Proof": "உடையாத தரம்", "Light Weight": "குறைந்த எடை",
        "Fire Tested": "தீ பரிசோதிக்கப்பட்டது", "Galvanised Steel": "கால்வனேற்றப்பட்ட எஃகு", "Auto Drop": "தானியங்கி வீழ்ச்சி", "Smoke Seal Option": "புகை தடுப்பு விருப்பம்",
        /* materials */
        "Galvanised Iron (GI)": "கால்வனேற்றப்பட்ட இரும்பு (GI)",
        "Hot-dip galvanised iron sheets offering superior rust resistance and structural rigidity. Our most popular material for long-lasting, corrosion-free shutters in all weather conditions.": "சிறந்த துரு எதிர்ப்பு மற்றும் கட்டமைப்பு வலிமையை வழங்கும் ஹாட்-டிப் கால்வனேற்றப்பட்ட இரும்பு தாள்கள். அனைத்து வானிலை நிலைகளிலும் நீண்ட காலம் உழைக்கும்.",
        "High-Grade Steel": "உயர் ரக எஃகு (Steel)",
        "Cold-rolled steel slats heat-treated for maximum tensile strength. Provides excellent dent and impact resistance — preferred for industrial and high-security applications.": "அதிக இழுவிசை வலிமைக்காக வெப்ப-சிகிச்சை செய்யப்பட்ட எஃகு தாள்கள். தொழில்துறை மற்றும் உயர் பாதுகாப்பு பயன்பாடுகளுக்கு விரும்பப்படுகிறது.",
        "Polycarbonate (Polycarbonate)": "பாலிகார்பனேட்",
        "Virtually unbreakable transparent panels with 250x the impact resistance of glass. Naturally UV-stabilised to prevent yellowing, maintaining clarity for years.": "கண்ணாடியை விட 250 மடங்கு அதிக தாக்க எதிர்ப்பைக் கொண்ட உடையாத வெளிப்படையான பேனல்கள். மஞ்சள் நிறமாவதைத் தடுக்க இயற்கையாகவே யுவி-நிலைப்படுத்தப்பட்டது.",
        "Stainless Steel": "துருப்பிடிக்காத எஃகு (Stainless Steel)",
        "Food-grade SS 304 and SS 316 options available for pharmaceutical, food processing, and coastal environments requiring hygiene and maximum corrosion resistance.": "மருந்து, உணவு பதப்படுத்துதல் மற்றும் கடலோர சூழல்களுக்குத் தேவையான சுகாதாரமான மற்றும் அதிக அரிப்பு எதிர்ப்பு கொண்ட SS 304 மற்றும் SS 316 விருப்பங்கள்.",
        "— Industrial Quality Fabrication": "— தொழில்துறை தர உற்பத்தி",
        /* process */
        "Inquiry & Consultation": "விசாரணை & ஆலோசனைகள்",
        "Call or WhatsApp us. We understand your requirement — shutter type, size, material, and application.": "எங்களை அழைக்கவும் அல்லது வாட்ஸ்அப் செய்யவும். ஷட்டர் வகை, அளவு, பொருள் மற்றும் பயன்பாடு ஆகியவற்றைப் புரிந்து கொள்கிறோம்.",
        "Our technician visits your site, takes precise measurements and assesses the structural requirements.": "எங்கள் தொழில்நுட்ப வல்லுநர் உங்கள் தளத்தைப் பார்வையிட்டு, துல்லியமான அளவீடுகளை எடுத்து கட்டமைப்பை மதிப்பிடுகிறார்.",
        "Quotation": "விலை மேற்கோள்",
        "We provide a transparent, itemised quote. No hidden charges — material, fabrication, and fitting all included.": "நாங்கள் ஒரு வெளிப்படையான, விரிவான மேற்கோளை வழங்குகிறோம். மறைமுக கட்டணங்கள் இல்லை — பொருள், உற்பத்தி மற்றும் பொருத்துதல் அனைத்தும் அடங்கும்.",
        "Fabrication": "உற்பத்தி செயல்முறை",
        "Shutters are custom-fabricated in our workshop to exact specifications — cut, welded, and quality-checked.": "ஷட்டர்கள் எங்களது சொந்த பட்டறையில் துல்லியமான விவரக்குறிப்புகளுக்கு ஏற்ப தனிப்பயனாக்கப்பட்டு தரம் சரிபார்க்கப்படுகின்றன.",
        "Install & Warranty": "நிறுவல் & உத்தரவாதம்",
        "Professional installation by our team followed by full operational testing and 5-year service warranty.": "எங்கள் குழுவின் தொழில்முறை நிறுவலைத் தொடர்ந்து முழு செயல்பாட்டு சோதனை மற்றும் 5 வருட சேவை உத்தரவாதம் வழங்கப்படுகிறது.",
        /* why */
        "22 Years of Local Expertise": "22 ஆண்டுகள் உள்ளூர் நிபுணத்துவம்",
        "Founded in 2003, we have installed over 10k+ shutters across Rajapalayam and the surrounding district. Our team knows local building codes, climate demands, and customer expectations inside out.": "2003 இல் நிறுவப்பட்ட நாங்கள், ராஜபாளையம் மற்றும் அதைச் சுற்றியுள்ள பகுதிகளில் 10 ஆயிரத்திற்கும் மேற்பட்ட ஷட்டர்களை நிறுவியுள்ளோம். உள்ளூர் தேவைகளை நாங்கள் அறிவோம்.",
        "5 Year Full Service Warranty": "5 வருட முழு சேவை உத்தரவாதம்",
        "Every installation comes with a 60-month comprehensive warranty covering both parts and labour. If anything fails within the warranty period, we fix it — no questions asked.": "ஒவ்வொரு நிறுவலும் பாகங்கள் மற்றும் உழைப்பு இரண்டையும் உள்ளடக்கிய 60 மாத விரிவான உத்தரவாதத்துடன் வருகிறது. எந்த கேள்வியும் இன்றி சரிசெய்வோம்.",
        "Custom Fabrication — Any Size": "தனிப்பயன் உற்பத்தி — எந்த அளவிலும்",
        "From small 4-foot shop openings to 30-foot industrial warehouse doors, we custom fabricate every shutter to precise measurements. No off-the-shelf compromise.": "சிறிய 4 அடி கடை திறப்புகள் முதல் 30 அடி தொழில்துறை கிடங்கு கதவுகள் வரை, ஒவ்வொரு ஷட்டரையும் துல்லியமான அளவீடுகளுக்கு ஏற்ப உருவாக்குகிறோம்.",
        "Transparent Pricing": "வெளிப்படையான விலையிடல்",
        "We provide detailed, itemised quotations before work begins. Material costs, fabrication, transport, and installation fees are clearly broken down — no surprise charges at handover.": "வேலை தொடங்கும் முன் விரிவான மேற்கோள்களை வழங்குகிறோம். பொருள் செலவுகள், போக்குவரத்து மற்றும் நிறுவல் கட்டணங்கள் தெளிவாக பிரிக்கப்பட்டுள்ளன.",
        "Post-Installation Support": "நிறுவலுக்குப் பிந்தைய ஆதரவு",
        "Our relationship doesn't end at installation. We offer annual maintenance contracts, spare parts supply, and emergency breakdown visits to keep your shutters running for decades.": "எங்கள் உறவு நிறுவலுடன் முடிவடையாது. உங்கள் ஷட்டர்களை பல தசாப்தங்களாக இயக்க அவசர முறிவு வருகைகள் மற்றும் பராமரிப்பு ஒப்பந்தங்களை வழங்குகிறோம்.",
        "FREE SITE VISIT & ESTIMATE": "இலவச தள வருகை & மதிப்பீடு",
        "No obligation. Our experienced technician will visit your site, measure, assess, and provide a detailed written quotation — completely free of charge.": "எந்தவொரு கட்டாயமும் இல்லை. எங்களது அனுபவம் வாய்ந்த தொழில்நுட்ப வல்லுநர் உங்கள் தளத்தைப் பார்வையிட்டு, முற்றிலும் இலவசமாக விரிவான மேற்கோளை வழங்குவார்.",
        /* warranty */
        "5 YEAR FULL WARRANTY — PARTS & LABOUR INCLUDED": "5 வருட முழு உத்தரவாதம் — உதிரிபாகங்கள் & உழைப்பு கட்டணம் அடங்கும்",
        "Free Repairs": "இலவச பழுதுபார்ப்பு", "Parts Covered": "பாகங்கள் கவரேஜ்", "Phone Support": "தொலைபேசி ஆதரவு", "On-Site Visit": "தள வருகை",
        /* service area */
        "Headquartered in Rajapalayam with a branch office in Madurai and Bangalore Supreme Rolling Shutters distributes and installs across all districts of south india. Our teams are equipped for on-site visits, fabrication dispatch, and post-installation service statewide.": "ராஜபாளையத்தை தலைமையிடமாகக் கொண்டு, மதுரை மற்றும் பெங்களூரில் கிளை அலுவலகங்களைக் கொண்டுள்ள சுப்ரீம் ரோலிங் ஷட்டர்கள் தென்னிந்தியாவின் அனைத்து மாவட்டங்களுக்கும் விநியோகம் செய்து நிறுவுகிறது. மாநிலம் தழுவிய சேவைக்கு எங்களது குழுக்கள் எப்போதும் தயாராக உள்ளன.",
        "Headquarters": "தலைமையகம்", "Branch Office": "கிளை அலுவலகம்",
        "Virudhunagar District · Est. 2003 · Primary Workshop & Fabrication Unit": "விருதுநகர் மாவட்டம் · தொடக்கம் 2003 · முதன்மை பட்டறை & உற்பத்தி பிரிவு",
        "Central Tamil Nadu Hub · Sales, Site Visits & Installation Support": "மத்திய தமிழக மையம் · விற்பனை, தள வருகைகள் & நிறுவல் ஆதரவு",
        "Nelamangala Hub · Sales, Site Visits & Installation Support": "நெலமங்களா மையம் · விற்பனை, தள வருகைகள் & நிறுவல் ஆதரவு",
        "All south Districts ✦": "தென்னிந்தியாவின் அனைத்து மாவட்டங்கள் ✦",
        "Years in Business": "தொழில் ஆண்டுகள்", "Total Installations": "மொத்த நிறுவல்கள்", "Districts Covered": "மாவட்டங்கள் சேவை", "Office Locations": "அலுவலக இருப்பிடங்கள்",
        /* cities */
        "Rajapalayam": "ராஜபாளையம்", "Madurai": "மதுரை", "Bangalore": "பெங்களூர்", "Chennai": "சென்னை", "Coimbatore": "கோயம்புத்தூர்", "Trichy": "திருச்சி",
        "Salem": "சேலம்", "Tirunelveli": "திருநெல்வேலி", "Vellore": "வேலூர்", "Virudhunagar": "விருதுநகர்", "Sivakasi": "சிவகாசி", "Tenkasi": "தென்காசி",
        "Kanyakumari": "கன்னியாகுமரி", "Erode": "ஈரோடு", "Thanjavur": "தஞ்சாவூர்", "Dindigul": "திண்டுக்கல்",
        /* FAQ */
        "How long does installation take?": "நிறுவலுக்கு எவ்வளவு நேரம் ஆகும்?",
        "Standard single shutter installations typically take 3–5 hours including concrete work and finishing. Multiple shutters or large industrial doors may require 1–2 days. We always provide a time estimate before starting work.": "நிலையான ஒற்றை ஷட்டர் நிறுவல்கள் பொதுவாக சிமெண்ட் வேலை மற்றும் முடித்தல் உட்பட 3–5 மணி நேரம் ஆகும். பல ஷட்டர்கள் அல்லது பெரிய தொழில்துறை கதவுகளுக்கு 1–2 நாட்கள் தேவைப்படலாம். வேலை தொடங்கும் முன் நேர மதிப்பீட்டை எப்போதும் வழங்குகிறோம்.",
        "What materials do you recommend for coastal areas?": "கடலோரப் பகுதிகளுக்கு என்ன பொருட்களைப் பரிந்துரைக்கிறீர்கள்?",
        "For coastal environments, we strongly recommend hot-dip galvanised steel with a powder-coat finish, or stainless steel (SS 316) for maximum salt-air corrosion resistance. We apply additional anti-rust primers and advise annual maintenance inspections.": "கடலோர சூழல்களுக்கு, பவுடர்-கோட் பூச்சு கொண்ட ஹாட்-டிப் கால்வனேற்றப்பட்ட எஃகு அல்லது அதிகபட்ச உப்பு-காற்று அரிப்பு எதிர்ப்பிற்காக துருப்பிடிக்காத எஃகு (SS 316) ஆகியவற்றை நாங்கள் வலுவாக பரிந்துரைக்கிறோம். கூடுதல் துரு எதிர்ப்பு பிரைமர்களைப் பயன்படுத்தி, ஆண்டு பராமரிப்பு பரிசோதனையை பரிந்துரைக்கிறோம்.",
        "Can you retrofit a motorised system to my existing shutter?": "ஏற்கனவே உள்ள எனது ஷட்டரில் மோட்டார் அமைப்பைப் பொருத்த முடியுமா?",
        "Yes, in most cases we can retrofit a tubular motor and control system to an existing manual or gear shutter, provided the structure and drum assembly are in good condition. Our technician will assess during the free site visit.": "ஆம், பெரும்பாலான சந்தர்ப்பங்களில், தற்போதைய ஷட்டரின் கட்டமைப்பு மற்றும் டிரம் அசெம்பிளி நல்ல நிலையில் இருந்தால், நாங்கள் ஒரு மோட்டார் மற்றும் கட்டுப்பாட்டு அமைப்பைப் பொருத்தலாம். இலவச தள வருகையின் போது எங்கள் தொழில்நுட்ப வல்லுநர் மதிப்பிடுவார்.",
        "What does the 5-year warranty cover?": "5 வருட உத்தரவாதம் எவற்றை உள்ளடக்கியது?",
        "The warranty covers all mechanical failures, structural weld defects, spring fatigue, internal assembly adjustments, and motor electronic malfunctions under normal operational usage conditions.": "உத்தரவாதமானது அனைத்து மெக்கானிக்கல் தோல்விகள், வெல்டிங் குறைபாடுகள், ஸ்பிரிங் சோர்வு மற்றும் சாதாரண செயல்பாட்டு பயன்பாட்டின் கீழ் மோட்டார் மின்னணு செயலிழப்புகளை உள்ளடக்கியது.",
        "Do you offer annual maintenance contracts after the warranty period?": "உத்தரவாதக் காலத்திற்குப் பிறகு ஆண்டு பராமரிப்பு ஒப்பந்தங்களை வழங்குகிறீர்களா?",
        "Yes. We offer Annual Maintenance Contracts (AMC) that include two scheduled service visits per year, lubrication and adjustment of all moving parts, priority call-out for breakdown repairs, and discounted spare parts. Contact us for AMC pricing.": "ஆம். வருடத்திற்கு இரண்டு திட்டமிடப்பட்ட சேவை வருகைகள், அனைத்து நகரும் பாகங்களின் உயவூட்டல் மற்றும் சரிசெய்தல், அவசர முறிவு பழுதுபார்ப்பு மற்றும் தள்ளுபடி உதிரிபாகங்களை உள்ளடக்கிய ஆண்டு பராமரிப்பு ஒப்பந்தங்களை (AMC) நாங்கள் வழங்குகிறோம். AMC கட்டணத்திற்கு தொடர்பு கொள்ளவும்.",
        "What is the typical lifespan of your shutters?": "உங்கள் ஷட்டர்களின் பொதுவான ஆயுட்காலம் என்ன?",
        "Our GI and steel shutters regularly last 15–25 years with basic annual maintenance. Polycarbonate shutters have a typical lifespan of 10–15 years. Motorised components typically last 8–12 years depending on usage frequency.": "எங்கள் ஜிஐ மற்றும் எஃகு ஷட்டர்கள் அடிப்படை வருடாந்திர பராமரிப்புடன் 15–25 ஆண்டுகள் வரை நீடிக்கும். பாலிகார்பனேட் ஷட்டர்கள் 10–15 ஆண்டுகள் ஆயுட்காலம் கொண்டவை. மோட்டார் பாகங்கள் பயன்பாட்டைப் பொறுத்து 8–12 ஆண்டுகள் நீடிக்கும்."
    };

    /* Extra translations appended to the same dictionary */
    Object.assign(TA, {
        /* calculator */
        "Enter your shutter type, size and number of shutters to get an instant cost estimate. Valid for Tamil Nadu, Puducherry & Kerala & karnataka & andhra.": "உடனடி செலவு மதிப்பீட்டைப் பெற உங்கள் ஷட்டர் வகை, அளவு மற்றும் ஷட்டர்களின் எண்ணிக்கையை உள்ளிடவும். தமிழ்நாடு, புதுச்சேரி, கேரளா, கர்நாடகா மற்றும் ஆந்திராவிற்கு செல்லுபடியாகும்.",
        "No. of Shutters": "ஷட்டர்களின் எண்ணிக்கை",
        "Operation Type": "இயக்க முறை", "Material / Shutter Type": "பொருள் / ஷட்டர் வகை", "Width (Feet)": "அகலம் (அடி)", "Height (Feet)": "உயரம் (அடி)",
        "Select operation…": "இயக்க முறையைத் தேர்ந்தெடுக்கவும்…", "Manual (Push)": "கைமுறை புஷ் (Manual)", "Gear Operated": "கியர் மூலம் இயங்குவது", "Motor Operated (Automatic)": "மோட்டார் மூலம் இயங்குவது",
        "Select type…": "வகையைத் தேர்ந்தெடுக்கவும்…", "Add 18% GST to estimate": "மதிப்பீட்டில் 18% GST சேர்க்கவும்",
        "⚠ Please fill all fields before calculating.": "⚠ கணக்கிடுவதற்கு முன் அனைத்து புலங்களையும் நிரப்பவும்.",
        "Calculate My Price": "விலையைக் கணக்கிடுங்கள்", "Applicable regions:": "செல்லுபடியாகும் பகுதிகள்:",
        "Tamil Nadu · Puducherry · Kerala · karnataka · andhra": "தமிழ்நாடு · புதுச்சேரி · கேரளா · கர்நாடகா · ஆந்திரா",
        "Rates include supply + installation. Final quote after free site visit.": "விலையில் பொருட்கள் + நிறுவல் கட்டணம் அடங்கும். நேரடி ஆய்வுக்குப் பின் இறுதி விலை முடிவு செய்யப்படும்.",
        "Select operation & material,": "இயக்க முறை & பொருளைத் தேர்ந்தெடுத்து,", "enter size, then calculate": "அளவை உள்ளிட்டு கணக்கிடவும்",
        "Estimated Total Cost": "மதிப்பிடப்பட்ட மொத்த செலவு", "Width": "அகலம்", "Height": "உயரம்", "Operation": "இயக்க முறை", "Material": "பொருள்",
        "Note:": "குறிப்பு:", "Estimate based on standard installation. Final price confirmed after free site visit — wall type, civil work & access conditions may vary.": "நிலையான நிறுவலை அடிப்படையாகக் கொண்ட செலவு. இலவச தள வருகைக்குப் பிறகு இறுதி விலை உறுதி செய்யப்படும் — சுவர் வகை, சிவில் வேலை & அணுகல் நிலைகள் மாறுபடலாம்.",
        "Valid: Tamil nadu · Puducherry · Kerala · karnataka · andhra.": "செல்லுபடியாகும்: தமிழ்நாடு · புதுச்சேரி · கேரளா · கர்நாடகா · ஆந்திரா.",
        "WhatsApp This Quote": "இந்த மேற்கோளை வாட்ஸ்அப் செய்யவும்", "Copy": "நகலெடு",
        /* contact */
        "Chat on WhatsApp →": "வாட்ஸ்அப்பில் அரட்டையடிக்க →", "supremeshutters777@gmail.com →": "மின்னஞ்சல் அனுப்ப →",
        "WhatsApp": "வாட்ஸ்அப்", "Email": "மின்னஞ்சல்", "Pre-filled quote template": "முன்பூர்த்தி செய்யப்பட்ட மேற்கோள் வார்ப்புரு",
        "Rajapalayam, Virudhunagar District, Tamil Nadu": "ராஜபாளையம், விருதுநகர் மாவட்டம், தமிழ்நாடு",
        "Madurai, Tamil Nadu": "மதுரை, தமிழ்நாடு", "Central TN — Sales & Installation Support": "மத்திய தமிழகம் — விற்பனை & நிறுவல் ஆதரவு",
        "Bangalore, karnataka": "பெங்களூர், கர்நாடகா", "Nelamangala — Sales & Installation Support": "நெலமங்களா — விற்பனை & நிறுவல் ஆதரவு",
        "Working Hours": "வேலை நேரம்", "Mon – Sat: 8:00 AM – 9:00 PM": "திங்கள் – சனி: காலை 8:00 – இரவு 9:00",
        "Your Name": "உங்கள் பெயர்", "Phone Number": "தொலைபேசி எண்", "Shutter Type": "ஷட்டர் வகை", "Approximate Size": "தோராயமான அளவு",
        "Town / Area": "நகரம் / பகுதி", "Additional Details": "கூடுதல் விவரங்கள்", "Send Inquiry": "விசாரணையை அனுப்பவும்",
        "Motorized Shutter": "மோட்டார் ஷட்டர்", "Gear Shutter": "கியர் ஷட்டர்", "Manual / Push Shutter": "கைமுறை புஷ் ஷட்டர்",
        "High-Security Shutter": "உயர் பாதுகாப்பு ஷட்டர்", "Polycarbonate Shutter": "பாலிகார்பனேட் ஷட்டர்", "Fire-Rated Shutter": "தீ தடுப்பு ஷட்டர்",
        "Not Sure — Need Advice": "உறுதியாக தெரியவில்லை — ஆலோசனை தேவை",
        /* before / after */
        "Drag the slider to see how Supreme shutters transform shopfronts across Tamil Nadu — real projects, real results.": "சுப்ரீம் ஷட்டர்கள் தமிழகம் முழுவதும் உள்ள கடைகளின் முகப்புகளை எவ்வாறு மாற்றுகின்றன என்பதைக் காண ஸ்லைடரை இழுக்கவும் — உண்மையான திட்டங்கள், உண்மையான முடிவுகள்.",
        "Before": "முன்னர்", "After": "பின்னர்",
        "Raja Textiles — Main Godown": "ராஜா டெக்ஸ்டைல்ஸ் — பிரதான கிடங்கு",
        "Full-width motorized shutter fitted across the main textile godown entrance, with a powder-coated finish matched to the existing facade.": "பிரதான ஜவுளி கிடங்கு நுழைவாயிலில் முழு அகல மோட்டார் ஷட்டர் பொருத்தப்பட்டது; ஏற்கனவே உள்ள முகப்பிற்கு ஏற்ப பவுடர்-கோட் பூச்சு.",
        "Motorized": "மோட்டார்", "Manual Push": "கைமுறை புஷ்", "Gear Operated": "கியர் இயக்கம்",
        "Sri Krishna Pharma — New Shopfront": "ஸ்ரீ கிருஷ்ணா பார்மா — புதிய கடை முகப்பு",
        "Manual push shutter installed on a newly built pharmacy, neatly sealed into the masonry opening with colour-matched side guides.": "புதிதாக கட்டப்பட்ட மருந்தகத்தில் கைமுறை புஷ் ஷட்டர் பொருத்தப்பட்டது; நிறம் பொருந்திய பக்க வழிகாட்டிகளுடன் நேர்த்தியாக பொருத்தப்பட்டது.",
        "Lakshmi Crackers — Godown Row": "லட்சுமி கிராக்கர்ஸ் — கிடங்கு வரிசை",
        "A row of heavy-duty gear shutters for a fireworks godown — fast, secure access for loading and dispatch every day.": "பட்டாசு கிடங்கிற்கான வரிசையான ஹெவி-டியூட்டி கியர் ஷட்டர்கள் — தினசரி ஏற்றுமதி மற்றும் அனுப்புதலுக்கு விரைவான, பாதுகாப்பான அணுகல்.",
        "Fashion Hub Boutique — Showroom Front": "ஃபேஷன் ஹப் புட்டிக் — ஷோரூம் முகப்பு",
        "Motorized shutter fitted to a boutique showroom front, installed in a single day with a silent motor and remote control.": "ஒரே நாளில் அமைதியான மோட்டார் மற்றும் ரிமோட் கண்ட்ரோலுடன் புட்டிக் ஷோரூம் முகப்பில் மோட்டார் ஷட்டர் பொருத்தப்பட்டது.",
        /* service map */
        "Tamil Nadu": "தமிழ்நாடு", "Service Network": "சேவை நெட்வொர்க்", "TAMIL NADU": "தமிழ்நாடு", "KARNATAKA": "கர்நாடகா",
        "Select a city on the network map to see local installation stats. Our HQ in Rajapalayam and branch in Madurai ensure rapid response across the state.": "இன்ஸ்டாலேஷன் புள்ளிவிவரங்களைக் காண வரைபடத்தில் ஒரு நகரத்தைத் தேர்ந்தெடுக்கவும். ராஜபாளையம் தலைமையகம் மற்றும் மதுரை கிளை மாநிலம் முழுவதும் விரைவான பதிலை உறுதி செய்கின்றன.",
        "BRANCH": "கிளை", "HQ": "தலைமையகம்", "Pan-Tamil Nadu Coverage": "தமிழகம் தழுவிய சேவை நெட்வொர்க்",
        "Explore our service network by selecting a marked city to view its installation details. Contact our team to confirm coverage, site-visit availability, and delivery timelines for your location.": "நிறுவல் விவரங்களைக் காண குறிக்கப்பட்ட நகரத்தைத் தேர்ந்தெடுக்கவும். உங்கள் பகுதியில் சேவை கிடைப்பது, தளப் பார்வை நேரம் மற்றும் விநியோக காலத்தை எங்கள் குழுவிடம் உறுதிப்படுத்தவும்.",
        "Share Your Location": "உங்கள் இருப்பிடத்தைப் பகிரவும்", "Site Measurement": "தள அளவீடு", "Choose Operation Type": "இயக்க முறையைத் தேர்ந்தெடுக்கவும்", "Get Your Quote": "உங்கள் மேற்கோளைப் பெறுங்கள்",
        "Request Service in Your District": "உங்கள் மாவட்டத்தில் சேவைக்கு கோருங்கள்", "Click a city on the map to see installation statistics.": "புள்ளிவிவரங்களைக் காண வரைபடத்தில் ஒரு நகரத்தை கிளிக் செய்யவும்.",
        "Happy Clients": "மகிழ்ச்சியான வாடிக்கையாளர்கள்", "Avg Rating": "சராசரி மதிப்பீடு", "Response Time": "பதிலளிக்கும் நேரம்",
        "Get Quote in": "மேற்கோள் பெறுக:", "← All locations": "← அனைத்து இடங்கள்",
        /* testimonials */
        '"Got our entire showroom front done — 4 motorized shutters. Perfectly silent, flawless finish. Supreme\'s team was professional from site visit to handover. Highly recommended."': '"எங்கள் முழு ஷோரூம் முகப்பையும் மாற்றினோம் — 4 மோட்டார் ஷட்டர்கள். முற்றிலும் சத்தமில்லாத இயக்கம், குறைபாடற்ற பூச்சு. தள வருகை முதல் ஒப்படைப்பு வரை சுப்ரீம் குழுவினர் தொழில்முறையாக செயல்பட்டனர். மிகவும் பரிந்துரைக்கிறேன்."',
        "Rajapalayam · Showroom Owner": "ராஜபாளையம் · ஷோரூம் உரிமையாளர்",
        '"Called for a warranty issue 2 years after installation — they came the next morning and fixed it without any charge. That kind of after-service is rare. 5 stars without hesitation."': '"நிறுவப்பட்ட 2 ஆண்டுகளுக்குப் பிறகு ஒரு சிறிய சிக்கலுக்காக அழைத்தேன் — அவர்கள் அடுத்த நாள் காலையிலேயே வந்து எந்த கட்டணமும் இன்றி அதை சரிசெய்தனர். அத்தகைய விற்பனைக்கு பிந்தைய சேவை அரிதானது. தயக்கமின்றி 5 நட்சத்திரங்கள்."',
        "Virudhunagar · Warehouse": "விருதுநகர் · கிடங்கு",
        '"Polycarbonate shutters for my pharmacy — customers can see the store even when closed. Quality is excellent and the price was fair. Very satisfied with Supreme."': '"எனது மருந்தகத்திற்கான பாலிகார்பனேட் ஷட்டர்கள் — மூடியிருக்கும் போது கூட வாடிக்கையாளர்கள் கடையைப் பார்க்க முடியும். தரம் சிறப்பாக உள்ளது மற்றும் விலை நியாயமானது. சுப்ரீம் நிறுவனத்தில் மிகவும் திருப்தி அடைகிறேன்."',
        "Madurai · Pharmacy": "மதுரை · மருந்தகம்",
        '"Industrial shutters for our factory gate — 22ft wide. They handled it perfectly. Smooth gear operation, solid weld quality, and delivered exactly on time."': '"எங்கள் தொழிற்சாலை வாயிலுக்கான தொழில்துறை ஷட்டர்கள் — 22 அடி அகலம். அதை அவர்கள் மிகச்சரியாக கையாண்டனர். மென்மையான கியர் செயல்பாடு, உறுதியான வெல்டிங் தரம் மற்றும் சொன்ன நேரத்தில் வழங்கப்பட்டது."',
        "Sivakasi · Factory": "சிவகாசி · தொழிற்சாலை",
        '"Bangalore branch team was very responsive. Got 3 shutters installed in our Nelamangala warehouse. Neat work, good communication, and transparent billing."': '"பெங்களூர் கிளைக் குழு மிகவும் பொறுப்பாக செயல்பட்டது. நெலமங்களாவில் உள்ள எங்கள் கிடங்கில் 3 ஷட்டர்களை நிறுவினோம். நேர்த்தியான வேலை, நல்ல தொடர்பு மற்றும் வெளிப்படையான பில்லிங்."',
        "Bangalore · Logistics Firm": "பெங்களூர் · தளவாட நிறுவனம்",
        '"10-year-old Supreme shutter still working perfectly — just had the annual service done. Built to last. Will order two more for our new branch."': '"10 ஆண்டுகள் பழமையான சுப்ரீம் ஷட்டர் இன்னும் சரியாக வேலை செய்கிறது — வருடாந்திர சேவையை இப்போதுதான் முடித்தோம். நீண்ட காலம் உழைக்கக்கூடியது. எங்கள் புதிய கிளைக்கு மேலும் இரண்டை ஆர்டர் செய்வோம்."',
        "Tenkasi · Textile Shop": "தென்காசி · ஜவுளி கடை",
        /* compare */
        "Compare our shutter types side by side to find the perfect fit for your space and budget.": "உங்கள் இடம் மற்றும் பட்ஜெட்டுக்கு மிகவும் பொருத்தமானதைக் கண்டறிய எங்கள் ஷட்டர் வகைகளை அருகருகே ஒப்பிட்டுப் பாருங்கள்.",
        "Feature": "அம்சங்கள்", "Manual": "கைமுறை", "Gear": "கியர்", "POPULAR": "பிரபலம்", "High-Security": "உயர் பாதுகாப்பு",
        "Push Up": "கைமுறை புஷ்", "Gear Handle": "கியர் ஹேண்டில்", "Remote / Switch": "ரிமோட் / சுவிட்ச்", "Key + Lock": "சாவி + பூட்டு",
        "Electricity Needed": "மின்சாரம் தேவையா?", "✗ No": "✗ இல்லை", "✓ Yes": "✓ ஆம்",
        "Best Application": "சிறந்த பயன்பாடு", "Small shops": "சிறிய கடைகள்", "Medium shops": "நடுத்தர கடைகள்", "Showrooms / Large": "ஷோரூம்கள் / பெரியவை", "Banks / Jewellery": "வங்கிகள் / நகைக்கடைகள்",
        "Starting Rate": "தொடக்க விலை", "₹220/sqft": "₹220/ச.அடி", "₹320/sqft": "₹320/ச.அடி", "₹470/sqft": "₹470/ச.அடி", "Custom Quote": "தனிப்பயன் மேற்கோள்",
        "Noise Level": "சத்தத்தின் அளவு", "Low": "குறைவு", "Very Low": "மிகக் குறைவு", "Auto Timer / App": "தானியங்கி டைமர் / ஆப்", "✓ Available": "✓ கிடைக்கிறது",
        "Maintenance": "பராமரிப்பு", "Expected Lifespan": "எதிர்பார்க்கும் ஆயுள்", "15–20 yrs": "15–20 ஆண்டுகள்", "18–25 yrs": "18–25 ஆண்டுகள்", "20–30 yrs": "20–30 ஆண்டுகள்",
        "✓ 5 Years": "✓ 5 ஆண்டுகள்", "Security Level": "பாதுகாப்பு நிலை",
        /* configurator / studio */
        "Preview a shutter concept on your own storefront. Upload a shop photo, choose a mechanism & colour, then generate a realistic visual mock-up for discussion with our installation team.": "உங்கள் சொந்த கடை முகப்பில் ஷட்டர் கான்செப்ட்டை முன்னோட்டமாகப் பாருங்கள். ஒரு கடை புகைப்படத்தைப் பதிவேற்றி, இயக்க முறை & நிறத்தைத் தேர்ந்தெடுத்து, நிறுவல் குழுவுடன் விவாதிக்க ஒரு யதார்த்தமான படத்தை உருவாக்கவும்.",
        "01 / Your shop photo": "01 / உங்கள் கடை புகைப்படம்",
        "Use a front-facing photo with the entrance visible. The mock-up keeps your building and surroundings exactly as photographed.": "நுழைவாயில் தெரியும் முன்பக்கப் புகைப்படத்தைப் பயன்படுத்தவும். உங்கள் கட்டிடமும் சுற்றுப்புறமும் புகைப்படத்தில் உள்ளபடியே இருக்கும்.",
        "No photo selected. JPG, PNG or WebP; up to 8 MB. No photo? A demo storefront is used.": "புகைப்படம் தேர்ந்தெடுக்கப்படவில்லை. JPG, PNG அல்லது WebP; அதிகபட்சம் 8 MB. புகைப்படம் இல்லையா? டெமோ கடை முகப்பு பயன்படுத்தப்படும்.",
        "02 / Choose your shutter": "02 / உங்கள் ஷட்டரைத் தேர்ந்தெடுக்கவும்", "Normal / Manual": "சாதாரண / மேனுவல்",
        "Hand-operated rolling shutter with a clean, practical finish.": "நேர்த்தியான, நடைமுறை பூச்சுடன் கைமுறையால் இயக்கப்படும் ரோலிங் ஷட்டர்.",
        "Gear operated": "கியர் இயக்கம்", "Manual gear mechanism with a side gearbox and crank handle.": "பக்க கியர்பாக்ஸ் மற்றும் கிராங்க் ஹேண்டிலுடன் கூடிய கைமுறை கியர் அமைப்பு.",
        "Electric motor": "மின்சார மோட்டார்", "Motorized roller assembly with side motor housing and wall switch.": "பக்க மோட்டார் ஹவுசிங் மற்றும் சுவர் சுவிட்சுடன் கூடிய மோட்டார் ரோலர் அமைப்பு.",
        "03 / Colour finish": "03 / வண்ண பூச்சு", "Optional details": "விருப்ப விவரங்கள்", "Generate Shutter Concept": "ஷட்டர் கான்செப்ட்டை உருவாக்கு",
        "Concepts are illustrative only. Final measurements, fixing points, motor sizing and feasibility must be confirmed on-site. Your photo never leaves this page.": "கான்செப்ட்கள் விளக்கத்திற்கு மட்டுமே. இறுதி அளவீடுகள், பொருத்தும் புள்ளிகள், மோட்டார் அளவு மற்றும் சாத்தியக்கூறு தளத்திலேயே உறுதி செய்யப்பட வேண்டும். உங்கள் புகைப்படம் இந்தப் பக்கத்தை விட்டு வெளியே செல்லாது.",
        "Your shutter concept": "உங்கள் ஷட்டர் கான்செப்ட்", "Ready": "தயார்",
        "Drag the shutter to reposition · drag the gold corner handle to resize": "ஷட்டரை இழுத்து நகர்த்தவும் · அளவை மாற்ற தங்க மூலை பிடியை இழுக்கவும்",
        "Save concept image": "கான்செப்ட் படத்தைச் சேமி", "Send this design on WhatsApp": "இந்த வடிவமைப்பை வாட்ஸ்அப்பில் அனுப்பு", "Reset position": "நிலையை மீட்டமை",
        "LIVE PRODUCT VISUALISATION": "நேரடி தயாரிப்பு காட்சி", "AUTO DEMONSTRATION": "தானியங்கி காட்சி", "OPEN": "திற", "AUTO": "தானியங்கி", "CLOSE": "மூடு",
        "SHUTTER OPEN": "ஷட்டர் திறந்தது", "SHUTTER CLOSED": "ஷட்டர் மூடப்பட்டது",
        "Manual Mode": "மேனுவல் முறை", "Gear System": "கியர் அமைப்பு", "1. Mechanism Type": "1. இயக்க மெக்கானிசம் வகை", "Manual Push ": "மேனுவல் புஷ்",
        "Gear Box": "கியர் பாக்ஸ்", "Electric Motor": "மின்சார மோட்டார்", "2. Sheet Tint": "2. ஷீட் வண்ண சாயல்",
        "*Note: Final powder-coat finish will be matched to your RAL choice.": "*குறிப்பு: இறுதி பவுடர்-கோட் பூச்சு உங்கள் ஆர்ஏஎல் (RAL) தேர்வுக்கு ஏற்ப பொருத்தப்படும்.",
        "Enquire About This Build": "இந்த வடிவமைப்பை பற்றி விசாரிக்கவும்",
        /* trust + footer */
        "Zero": "பூஜ்யம்", "Hidden Charges": "மறைமுக கட்டணங்கள்", "Free": "இலவசம்", "Site Visit & Estimate": "தள வருகை & மதிப்பீடு",
        "AMC": "AMC", "Annual Maintenance Plans": "ஆண்டு பரமரிப்பு திட்டங்கள்",
        "Rolling Shutters": "ரோலிங் ஷட்டர்கள்", "Price Calculator": "விலை கணக்கீடு", "FAQ": "கேள்விகள்", "Contact": "தொடர்பு",
        "Supreme Rolling Shutters. Est. 2003 · Rajapalayam HQ · Madurai Branch · Bangalore Branch · Pan south india": "சுப்ரீம் ரோலிங் ஷட்டர்கள். தொடக்கம் 2003 · ராஜபாளையம் தலைமையகம் · மதுரை கிளை · பெங்களூர் கிளை · தென்னிந்தியா முழுவதும்."
    });

    /* Elements whose innerHTML (headings with <em>/<br>) is swapped as a whole.
       Keyed by the whitespace-normalised textContent of the English element. */
    var HTML_TA = {
        "Two Decades ofSteel & Trust": "இரண்டு தசாப்த கால<br><em>இரும்பு &amp; நம்பிக்கை</em>",
        "Our ShutterProduct Range": "எங்கள் ஷட்டர் <em>தயாரிப்பு</em><br>வகைகள்",
        "Materials WeTrust & Use": "நாங்கள் நம்பி <em>பயன்படுத்தும்</em><br>பொருட்கள்",
        "Our 5-StepInstallation Process": "எங்கள் <em>5-படி</em><br>நிறுவல் செயல்முறை",
        "Reasons ClientsChoose Us": "வாடிக்கையாளர்கள் எங்களை<br><em>தேர்ந்தெடுக்க</em> காரணங்கள்",
        "Pan south indiaDistribution": "தென்னிந்தியா முழுவதும்<br><em>விநியோகம்</em>",
        "FrequentlyAsked": "அடிக்கடி<br><em>கேட்கப்படுபவை</em>",
        "Price Calculator": "விலை <em>கணக்கீடு</em>",
        "You Might Also Need": "உங்களுக்கு இதுவும் <em>தேவைப்படலாம்</em>",
        "Request aFree Quote": "இலவச <em>மேற்கோள்</em><br>கோரவும்",
        "Before & AfterInstallations": "நிறுவலுக்கு <em>முன்னர் &amp; பின்னர்</em>",
        "Tamil NaduService Network": "தமிழ்நாடு<br><em>சேவை நெட்வொர்க்</em>",
        "What ClientsSay About Us": "வாடிக்கையாளர்கள் எங்களைப்<br><em>பற்றி</em> கூறுவது",
        "Which ShutterSuits You?": "எந்த ஷட்டர்<br><em>உங்களுக்கு ஏற்றது?</em>",
        "Configure Your Supreme Shutter": "உங்கள் <em>சுப்ரீம்</em> ஷட்டரை வடிவமைக்கவும்",
        "south indiawide": "தென்னிந்தியா<span style=\"font-size:1.4rem;color:var(--gold);\">முழுவதும்</span>",
        "Select operation & material,enter size, then calculate": "இயக்க முறை & பொருளைத் தேர்ந்தெடுத்து,<br>அளவை உள்ளிட்டு கணக்கிடவும்"
    };
    var TR_HTML_SEL = '.section-title, .legacy-heading, .recs-title, #dist-metric-text, #c-idle p';
    var TR_PH = {
        "Enter your name": "உங்கள் பெயரை உள்ளிடவும்", "+91 XXXXX XXXXX": "+91 XXXXX XXXXX",
        "e.g. 10": "எ.கா. 10", "e.g. 8": "எ.கா. 8", "e.g. 10ft × 8ft": "எ.கா. 10அடி × 8அடி",
        "e.g. Rajapalayam, Sivakasi…": "எ.கா. ராஜபாளையம், சிவகாசி…",
        "Tell us about your application — shop, warehouse, residence, etc.": "உங்கள் பயன்பாட்டைப் பற்றி எங்களிடம் கூறுங்கள் — கடை, கிடங்கு, வீடு போன்றவை.",
        "e.g. charcoal grey, keep the signboard and glass unchanged": "எ.கா. சாரக்கோல் கிரே, சைன்போர்டு மற்றும் கண்ணாடியை மாற்ற வேண்டாம்"
    };
    var REV = {};
    Object.keys(TA).forEach(function (k) { if (!(TA[k] in REV)) REV[TA[k]] = k; });
    var HTML_CACHE = new WeakMap();
    var TR_SKIP_IDS = { preloader: 1, 'mobile-menu': 1, 'lang-toggle': 1 };
    var TR_SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1, TEXTAREA: 1 };

    var state = { lang: 'en' };
    function isTa() { return state.lang === 'ta'; }
    function L(en, ta) { return isTa() ? ta : en; }

    function fixYears(s) {
        /* keep the dynamic years count correct in both languages */
        if (YEARS === 22) return s;
        return s.replace(/\b22(\+?)(?=\s?(?:Years|years|ஆண்டுகள்))/, YEARS + '$1');
    }
    function isSkipped(el) {
        var p = el;
        while (p && p !== document.body) {
            if (p.id && TR_SKIP_IDS[p.id]) return true;
            if (TR_SKIP_TAGS[p.tagName]) return true;
            if (p.hasAttribute && p.hasAttribute('data-no-i18n')) return true;
            p = p.parentElement;
        }
        return false;
    }
    function applyLang(lang) {
        state.lang = (lang === 'ta') ? 'ta' : 'en';
        var ta = state.lang === 'ta';
        store.set('supreme-lang', state.lang);
        document.documentElement.lang = ta ? 'ta' : 'en-IN';
        window.SupremeI18n = { lang: state.lang };

        /* 1) whole-element HTML swaps */
        $$(TR_HTML_SEL).forEach(function (el) {
            if (isSkipped(el)) return;
            if (!HTML_CACHE.has(el)) HTML_CACHE.set(el, el.innerHTML);
            var enText = norm(el.textContent);
            /* stored English key is captured the first time we see the English markup */
            var key = el.dataset.i18nKey;
            if (!key) { key = enText; el.dataset.i18nKey = key; }
            if (ta && HTML_TA[key]) el.innerHTML = HTML_TA[key];
            else el.innerHTML = HTML_CACHE.get(el);
        });

        /* 2) text nodes */
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var n, list = [];
        while ((n = walker.nextNode())) list.push(n);
        list.forEach(function (node) {
            var parent = node.parentElement;
            if (!parent || isSkipped(parent)) return;
            var raw = node.nodeValue;
            var trimmed = norm(raw);
            if (!trimmed) return;
            var key = trimmed;
            /* reverse-apply year tweak so lookups match the dictionary keys */
            var replacement;
            if (ta) {
                replacement = TA[key];
                if (replacement === undefined && YEARS !== 22) replacement = TA[key.replace(new RegExp('^' + YEARS + '\\b'), '22')];
                if (replacement === undefined) return;
                replacement = fixYears(replacement);
            } else {
                replacement = REV[key];
                if (replacement === undefined && YEARS !== 22) replacement = REV[key.replace(new RegExp('^' + YEARS + '\\b'), '22')];
                if (replacement === undefined) {
                    var fixedEn = fixYears(raw);
                    if (fixedEn !== raw) node.nodeValue = fixedEn;
                    return;
                }
                replacement = fixYears(replacement);
            }
            var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
            var next = lead + replacement + trail;
            if (next !== raw) node.nodeValue = next;
        });

        /* 3) placeholders */
        $$('input[placeholder], textarea[placeholder]').forEach(function (el) {
            if (!el.dataset.phEn) el.dataset.phEn = el.getAttribute('placeholder') || '';
            var en = el.dataset.phEn;
            el.setAttribute('placeholder', ta ? (TR_PH[en] || en) : en);
        });

        /* 4) language buttons */
        $$('#lang-toggle .lang-btn').forEach(function (b) {
            var active = b.dataset.lang === state.lang;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        refreshDynamicUI();
    }
    window.switchLang = function (lang) { applyLang(lang); };

    /* Placeholder hook; the real one is defined after the calculators below. */
    var refreshDynamicUI = function () { };

    /* ─────────────────────── 4. PRELOADER & HERO MOTION ──────────────────── */
    var heroStarted = false;
    function startHero() {
        if (heroStarted) return;
        heroStarted = true;
        window.dispatchEvent(new Event('supreme:ready'));
        var targets = '.hero-year,.hero-h1,.hero-sub,.hero-cta-row,.hero-stats';
        if (REDUCED || !HAS_GSAP) {
            $$(targets).forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; });
            animateCounters();
            return;
        }
        var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.to('.hero-year', { opacity: 1, y: 0, duration: 0.7 })
            .to('.hero-h1', { opacity: 1, y: 0, duration: 1.05, stagger: 0.06 }, '-=0.35')
            .to('.hero-sub', { opacity: 1, y: 0, duration: 0.75 }, '-=0.5')
            .to('.hero-cta-row', { opacity: 1, y: 0, duration: 0.75 }, '-=0.4')
            .to('.hero-stats', { opacity: 1, x: 0, duration: 0.75 }, '-=0.45');
        animateCounters();
    }
    window.__startHero = startHero;

    (function initPreloader() {
        var fill = document.getElementById('plFill');
        var pctEl = document.getElementById('plPct');
        if (!fill || !pctEl) { startHero(); return; }
        if (REDUCED) {
            var pl0 = document.getElementById('preloader');
            if (pl0) { pl0.classList.add('pl-done'); pl0.style.display = 'none'; }
            startHero();
            return;
        }
        var pct = 0;
        var interval = setInterval(function () {
            pct += 14 + Math.random() * 14;
            if (pct >= 100) {
                pct = 100;
                clearInterval(interval);
                fill.style.width = '100%';
                pctEl.textContent = '100%';
                setTimeout(function () {
                    var pl = document.getElementById('preloader');
                    if (pl) pl.classList.add('pl-done');
                    setTimeout(function () { if (pl) pl.style.display = 'none'; }, 520);
                    startHero();
                }, 260);
                return;
            }
            fill.style.width = pct + '%';
            pctEl.textContent = Math.floor(pct) + '%';
        }, 70);
    })();

    /* ───────────────────────────── 5. COUNTERS ───────────────────────────── */
    var countersDone = {};
    function runCounter(el, key) {
        if (countersDone[key]) return;
        countersDone[key] = true;
        var target = parseInt(el.dataset.target, 10) || 0;
        if (REDUCED) { el.textContent = target.toLocaleString('en-IN'); return; }
        var t0 = null, dur = 1300;
        function tick(ts) {
            if (!t0) t0 = ts;
            var p = Math.min(1, (ts - t0) / dur);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased).toLocaleString('en-IN');
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }
    function animateCounters() {
        $$('.hero-stats .counter-num').forEach(function (el, i) { runCounter(el, 'hero' + i); });
    }
    function initCounters() {
        $$('[data-years-counter]').forEach(function (el) { el.dataset.target = YEARS; });
        $$('.counter-num[data-target="22"], .showcase-counter[data-target="22"]').forEach(function (el) { el.dataset.target = YEARS; });
        function observeGroup(selector, key) {
            var root = $(selector);
            if (!root) return;
            var io = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) {
                    $$('.counter-num, .showcase-counter', root).forEach(function (el, i) { runCounter(el, key + i); });
                    io.disconnect();
                }
            }, { threshold: 0.25 });
            io.observe(root);
        }
        observeGroup('#showcase .metrics-strip', 'showcase');
        observeGroup('#service-area', 'area');
    }

    /* ─────────────────────── 6. SCROLL UI / REVEALS ──────────────────────── */
    var navbarEl = document.getElementById('navbar');
    var progressEl = document.getElementById('progress');
    var bttEl = document.getElementById('btt-btn');
    var ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
            var y = window.scrollY || document.documentElement.scrollTop;
            if (navbarEl) navbarEl.classList.toggle('scrolled', y > 40);
            var h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            if (progressEl) progressEl.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
            if (bttEl) bttEl.classList.toggle('show', y > 600);
            ticking = false;
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function initReveals() {
        var rv = $$('.rv');
        if (rv.length) {
            if ('IntersectionObserver' in window) {
                var io = new IntersectionObserver(function (entries) {
                    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
                }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
                rv.forEach(function (el) { io.observe(el); });
            } else rv.forEach(function (el) { el.classList.add('in'); });
        }
        if (!HAS_GSAP || REDUCED) return;

        var wide = window.innerWidth > 900;
        var revealPairs = [
            ['.reveal', { opacity: 0, y: 36 }],
            ['.reveal-left', wide ? { opacity: 0, x: -44 } : { opacity: 0, y: 24 }],
            ['.reveal-right', wide ? { opacity: 0, x: 44 } : { opacity: 0, y: 24 }],
            ['.section-label', wide ? { opacity: 0, x: -18 } : { opacity: 0 }]
        ];
        revealPairs.forEach(function (pair) {
            $$(pair[0]).forEach(function (el) {
                if (el.closest('#hero')) return;
                if (el.classList.contains('section-label') && el.closest('#product-configurator')) { /* fine */ }
                gsap.fromTo(el, pair[1], {
                    opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
                });
            });
        });
        $$('.section-title').forEach(function (el) {
            gsap.fromTo(el, { opacity: 0, y: 26 }, {
                opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
            });
        });
        $$('.products-grid, .process-steps, .why-list, .area-stats, .metrics-strip, .craft-strip').forEach(function (container) {
            var children = $$('.stagger-child', container);
            if (!children.length) return;
            gsap.fromTo(children, { opacity: 0, y: 30 }, {
                opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out',
                scrollTrigger: { trigger: container, start: 'top 88%', toggleActions: 'play none none none' }
            });
        });
        $$('.materials-layout .stagger-child').forEach(function (el, i) {
            gsap.fromTo(el, { opacity: 0, x: -26 }, {
                opacity: 1, x: 0, duration: 0.65, delay: i * 0.08, ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
            });
        });
        /* subtle parallax on hero title */
        gsap.to('.hero-h1', { y: -70, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    function initScrollSpy() {
        var links = $$('.nav-links a[href^="#"]');
        var map = {};
        links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
        if (!('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var id = entry.target.id;
                links.forEach(function (a) {
                    var active = a.getAttribute('href') === '#' + id;
                    a.classList.toggle('is-active', active);
                    if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
        $$('section[id]').forEach(function (s) {
            if (['hero', 'showcase', 'materials', 'faq', 'before-after', 'service-map-section', 'product-configurator'].indexOf(s.id) !== -1 || map[s.id] || s.id === 'products' || s.id === 'process' || s.id === 'why' || s.id === 'calculator' || s.id === 'contact' || s.id === 'testimonials' || s.id === 'compare') io.observe(s);
        });
    }

    /* ─────────────────────────── 7. CUSTOM CURSOR ────────────────────────── */
    (function initCursor() {
        if (!document.body.classList.contains('has-cursor')) return;
        var cursor = document.getElementById('cursor');
        var ring = document.getElementById('cursor-ring');
        if (!cursor || !ring) return;
        var mx = -100, my = -100, rx = -100, ry = -100;
        var trails = [];
        for (var i = 0; i < 8; i++) {
            var d = document.createElement('div');
            d.className = 'cur-trail';
            var s = 6 - i * 0.5;
            d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;opacity:' + ((1 - i / 8) * 0.5);
            document.body.appendChild(d);
            trails.push({ el: d, x: -100, y: -100 });
        }
        document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
        (function loop() {
            if (!document.hidden) {
                rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
                cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
                ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
                trails.forEach(function (t, i) {
                    var src = i === 0 ? { x: mx, y: my } : trails[i - 1];
                    t.x += (src.x - t.x) * 0.3; t.y += (src.y - t.y) * 0.3;
                    t.el.style.left = t.x + 'px'; t.el.style.top = t.y + 'px';
                });
            }
            requestAnimationFrame(loop);
        })();
        document.addEventListener('mouseover', function (e) {
            var hit = e.target.closest && e.target.closest('a, button, .product-card, .faq-q, .ba-slider-wrap, .map-node, .swatch, .concept-tint');
            if (hit) { cursor.style.width = '18px'; cursor.style.height = '18px'; ring.style.width = '54px'; ring.style.height = '54px'; }
        });
        document.addEventListener('mouseout', function (e) {
            var hit = e.target.closest && e.target.closest('a, button, .product-card, .faq-q, .ba-slider-wrap, .map-node, .swatch, .concept-tint');
            if (hit) { cursor.style.width = '12px'; cursor.style.height = '12px'; ring.style.width = '38px'; ring.style.height = '38px'; }
        });
    })();

    /* ─────────────────────────────── 8. FAQ ──────────────────────────────── */
    function initFAQ() {
        $$('.faq-q').forEach(function (q) {
            q.addEventListener('click', function () {
                var item = q.parentElement;
                var wasOpen = item.classList.contains('open');
                $$('.faq-item').forEach(function (i) { i.classList.remove('open'); });
                if (!wasOpen) item.classList.add('open');
            });
        });
    }

    /* ───────────────────────── 9. PRODUCT CARD SPOTLIGHT ─────────────────── */
    function initSpotlights() {
        $$('.product-card, .metric-cell, .pillar, .area-stat, .testi-card, .rec-card').forEach(function (el) {
            el.addEventListener('pointermove', function (e) {
                var r = el.getBoundingClientRect();
                el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
                el.style.setProperty('--my', (e.clientY - r.top) + 'px');
            });
        });
    }

    /* ─────────────────────────── 10. CALCULATOR ──────────────────────────── */
    var PRICES = {
        manual: [
            { label: 'MS Rolling Shutter', labelTa: 'எம்.எஸ் ரோலிங் ஷட்டர்', rate: 220 },
            { label: 'GI Colour Coated', labelTa: 'ஜி.ஐ வண்ண பூசப்பட்டது', rate: 310 },
            { label: 'GI Colour Coated Jumbo (5" leaf)', labelTa: 'ஜி.ஐ ஜம்போ (5 அங்குலம்)', rate: 330 },
            { label: 'MS Perforated', labelTa: 'எம்.எஸ் துளையிடப்பட்டது', rate: 240 },
            { label: 'GI Colour Perforated', labelTa: 'ஜி.ஐ வண்ண துளையிடப்பட்டது', rate: 330 },
            { label: 'Aluminium', labelTa: 'அலுமினியம்', rate: 850 },
            { label: 'Polycarbonate', labelTa: 'பாலிகார்பனேட்', rate: 1000 }
        ],
        gear: [
            { label: 'MS Rolling Shutter', labelTa: 'எம்.எஸ் ரோலிங் ஷட்டர்', rate: 320 },
            { label: 'GI Colour Coated', labelTa: 'ஜி.ஐ வண்ண பூசப்பட்டது', rate: 410 },
            { label: 'GI Jumbo (5" leaf)', labelTa: 'ஜி.ஐ ஜம்போ (5 அங்குலம்)', rate: 430 },
            { label: 'MS Perforated', labelTa: 'எம்.எஸ் துளையிடப்பட்டது', rate: 340 },
            { label: 'GI Colour Perforated', labelTa: 'ஜி.ஐ வண்ண துளையிடப்பட்டது', rate: 430 },
            { label: 'Aluminium', labelTa: 'அலுமினியம்', rate: 1000 },
            { label: 'Polycarbonate', labelTa: 'பாலிகார்பனேட்', rate: 1200 }
        ],
        motor: [
            { label: 'MS Rolling Shutter', labelTa: 'எம்.எஸ் ரோலிங் ஷட்டர்', rate: 470 },
            { label: 'GI Colour Coated', labelTa: 'ஜி.ஐ வண்ண பூசப்பட்டது', rate: 550 },
            { label: 'GI Jumbo (5" leaf)', labelTa: 'ஜி.ஐ ஜம்போ (5 அங்குலம்)', rate: 580 },
            { label: 'MS Perforated', labelTa: 'எம்.எஸ் துளையிடப்பட்டது', rate: 490 },
            { label: 'GI Colour Perforated', labelTa: 'ஜி.ஐ வண்ண துளையிடப்பட்டது', rate: 570 },
            { label: 'Aluminium', labelTa: 'அலுமினியம்', rate: 1200 },
            { label: 'Polycarbonate', labelTa: 'பாலிகார்பனேட்', rate: 1500 }
        ]
    };
    var OP_LABELS = { manual: 'Manual (Push)', gear: 'Gear Operated', motor: 'Motor (Automatic)' };
    var OP_LABELS_TA = { manual: 'கைமுறை புஷ்', gear: 'கியர் இயக்கம்', motor: 'தானியங்கி மோட்டார்' };
    var SALES_SLABEL = { manual: 'Manual', gear: 'Gear', motor: 'Motor' };

    function calcPopulateMat(preserve) {
        var opEl = document.getElementById('c-op');
        var sel = document.getElementById('c-mat');
        if (!opEl || !sel) return;
        var op = opEl.value;
        var prev = preserve ? sel.value : '';
        var ta = isTa();
        sel.innerHTML = '';
        var ph = document.createElement('option');
        ph.value = ''; ph.textContent = L('Select type…', 'வகையைத் தேர்ந்தெடுக்கவும்…');
        sel.appendChild(ph);
        if (op && PRICES[op]) {
            PRICES[op].forEach(function (item) {
                var o = document.createElement('option');
                o.value = item.rate;
                o.setAttribute('data-label', item.label);
                o.setAttribute('data-label-ta', item.labelTa);
                o.textContent = (ta ? item.labelTa : item.label) + ' — ₹' + item.rate + (ta ? '/ச.அடி' : '/sqft');
                sel.appendChild(o);
            });
        }
        if (prev) {
            for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === prev) { sel.selectedIndex = i; break; }
        }
        if (!preserve) resetCalcResult();
    }
    window.calcPopulateMat = function () { calcPopulateMat(false); };

    var calcRecTimer = null;
    function resetCalcResult() {
        if (calcRecTimer) { clearTimeout(calcRecTimer); calcRecTimer = null; }
        var res = document.getElementById('c-res');
        var idle = document.getElementById('c-idle');
        if (res) res.classList.remove('show');
        if (idle) idle.style.display = 'flex';
        var err = document.getElementById('c-err');
        if (err) err.classList.remove('show');
    }

    var calcExtras = {};
    function buildCalcExtras() {
        var form = $('.calc-form');
        if (!form || calcExtras.built) return;
        calcExtras.built = true;
        var err = document.getElementById('c-err');
        var gst = document.createElement('label');
        gst.className = 'calc-gst';
        gst.innerHTML = '<input type="checkbox" id="c-gst"> <span id="c-gst-text">Add 18% GST to estimate</span>';
        form.insertBefore(gst, err || null);

        var res = document.getElementById('c-res');
        var divider = res ? res.querySelector('.res-divider') : null;
        var bd = document.createElement('div');
        bd.className = 'res-breakdown';
        if (divider) divider.before(bd); else if (res) res.appendChild(bd);

        var wa = document.getElementById('c-wa');
        var act = document.createElement('div');
        act.className = 'res-actions';
        if (wa && wa.parentNode) { wa.parentNode.insertBefore(act, wa); act.appendChild(wa); }
        var cp = document.createElement('button');
        cp.type = 'button'; cp.className = 'wa-btn wa-copy'; cp.id = 'c-copy';
        cp.innerHTML = '<i class="far fa-copy"></i> <span>Copy</span>';
        act.appendChild(cp);

        var opEl = document.getElementById('c-op');
        var matEl = document.getElementById('c-mat');
        var wEl = document.getElementById('c-w');
        var hEl = document.getElementById('c-h');
        var qtyEl = document.getElementById('c-qty');
        var gstEl = document.getElementById('c-gst');
        opEl.addEventListener('change', function () { calcPopulateMat(false); });
        [matEl, wEl, hEl, qtyEl].forEach(function (el) { if (el) el.addEventListener('input', function () { autoCalc(); }); });
        gstEl.addEventListener('change', function () { autoCalc(true); });
        [wEl, hEl, qtyEl].forEach(function (el) { if (el) el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); calcRun(); } }); });
        cp.addEventListener('click', function () {
            var qtyTxt = document.getElementById('c-sqty') ? document.getElementById('c-sqty').textContent : '1';
            var txt = L(
                'Supreme Rolling Shutters estimate: ₹' + (document.getElementById('c-total').textContent) + ' (' + qtyTxt + ' × [' + document.getElementById('c-sw').textContent + ' × ' + document.getElementById('c-sh').textContent + '], ' + document.getElementById('c-smat').textContent + ', ' + document.getElementById('c-sop').textContent + '). Final price after free site visit. Call 98948 61777.',
                'சுப்ரீம் ரோலிங் ஷட்டர்கள் மதிப்பீடு: ₹' + (document.getElementById('c-total').textContent) + ' (' + qtyTxt + ' × [' + document.getElementById('c-sw').textContent + ' × ' + document.getElementById('c-sh').textContent + '], ' + document.getElementById('c-smat').textContent + ', ' + document.getElementById('c-sop').textContent + '). இறுதி விலை இலவச தள வருகைக்குப் பின். அழைக்க: 98948 61777.'
            );
            var done = function () {
                cp.innerHTML = '<i class="fas fa-check"></i> <span>' + L('Copied', 'நகலெடுக்கப்பட்டது') + '</span>';
                setTimeout(function () { cp.innerHTML = '<i class="far fa-copy"></i> <span>' + L('Copy', 'நகலெடு') + '</span>'; }, 1800);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(function () { });
            else done();
        });
    }
    function autoCalc(force) {
        if (!calcExtras.shown && !force) return;
        var op = document.getElementById('c-op').value;
        var mat = document.getElementById('c-mat').value;
        var w = parseFloat(document.getElementById('c-w').value);
        var h = parseFloat(document.getElementById('c-h').value);
        if (op && mat && w > 0 && h > 0) calcRun();
    }

    function calcRun() {
        var opEl = document.getElementById('c-op');
        var matSel = document.getElementById('c-mat');
        var wEl = document.getElementById('c-w');
        var hEl = document.getElementById('c-h');
        var err = document.getElementById('c-err');
        if (!opEl || !matSel || !wEl || !hEl || !err) return;
        var qtyEl = document.getElementById('c-qty');
        var op = opEl.value;
        var rate = parseFloat(matSel.value);
        var w = parseFloat(wEl.value);
        var h = parseFloat(hEl.value);
        var qtyRaw = qtyEl && qtyEl.value !== '' ? parseFloat(qtyEl.value) : 1;
        var qty = Math.floor(qtyRaw);
        var ta = isTa();

        var msg = '';
        if (!op) msg = L('Please select an operation type.', 'இயக்க முறையைத் தேர்ந்தெடுக்கவும்.');
        else if (!rate) msg = L('Please select a material / shutter type.', 'பொருள் / ஷட்டர் வகையைத் தேர்ந்தெடுக்கவும்.');
        else if (!(w > 0)) msg = L('Please enter a width between 1 and 120 ft.', '1 முதல் 120 அடி வரை அகலத்தை உள்ளிடவும்.');
        else if (!(h > 0)) msg = L('Please enter a height between 1 and 60 ft.', '1 முதல் 60 அடி வரை உயரத்தை உள்ளிடவும்.');
        else if (!(qty >= 1)) msg = L('Please enter how many shutters (1–500).', 'எத்தனை ஷட்டர்கள் என்பதை உள்ளிடவும் (1–500).');
        else if (qty > 500) msg = L('For more than 500 shutters please contact us directly.', '500-க்கு மேல் ஷட்டர்களுக்கு நேரடியாக எங்களைத் தொடர்பு கொள்ளவும்.');
        else if (w > 120) msg = L('Width above 120 ft needs a custom quote — please contact us.', '120 அடிக்கு மேல் அகலத்திற்கு தனிப்பயன் மேற்கோள் தேவை — எங்களைத் தொடர்பு கொள்ளவும்.');
        else if (h > 60) msg = L('Height above 60 ft needs a custom quote — please contact us.', '60 அடிக்கு மேல் உயரத்திற்கு தனிப்பயன் மேற்கோள் தேவை — எங்களைத் தொடர்பு கொள்ளவும்.');
        if (msg) { err.textContent = '⚠ ' + msg; err.classList.add('show'); return; }
        err.classList.remove('show');

        var area = w * h;
        var unitBase = Math.round(area * rate);
        var base = unitBase * qty;
        var gstEl = document.getElementById('c-gst');
        var gst = !!(gstEl && gstEl.checked);
        var gstAmt = Math.round(base * 0.18);
        var final = gst ? base + gstAmt : base;

        var selectedOpt = matSel.options[matSel.selectedIndex];
        var matLabel = ta ? selectedOpt.getAttribute('data-label-ta') : selectedOpt.getAttribute('data-label');
        var matRaw = selectedOpt.getAttribute('data-label');
        var opLabel = ta ? OP_LABELS_TA[op] : OP_LABELS[op];

        document.getElementById('c-total').textContent = inr(final);
        document.getElementById('c-rate').textContent = inr(rate);
        document.getElementById('c-sqft').textContent = area.toFixed(2) + L(' sqft', ' ச.அடி');
        document.getElementById('c-sw').textContent = w + L(' ft', ' அடி');
        document.getElementById('c-sh').textContent = h + L(' ft', ' அடி');
        document.getElementById('c-sop').textContent = opLabel;
        document.getElementById('c-smat').textContent = matLabel;
        var qtyCell = document.getElementById('c-sqty');
        if (qtyCell) qtyCell.textContent = qty + L(' shutters', ' ஷட்டர்கள்');
        var rateBox = document.getElementById('res-rate-box');
        if (rateBox) {
            var totalArea = (area * qty).toFixed(2);
            var rateHtml = ta
                ? '₹<span id="c-rate">' + inr(rate) + '</span>/ச.அடி &nbsp;·&nbsp; <strong id="c-sqft">' + area.toFixed(2) + ' ச.அடி</strong> × ' + qty + ' = ' + totalArea + ' ச.அடி'
                : '₹<span id="c-rate">' + inr(rate) + '</span>/sqft &nbsp;·&nbsp; <strong id="c-sqft">' + area.toFixed(2) + ' sqft</strong> × ' + qty + ' = ' + totalArea + ' sqft';
            rateBox.innerHTML = rateHtml;
        }

        var bd = $('#c-res .res-breakdown');
        if (bd) bd.innerHTML = L('Per shutter: ₹', 'ஒரு ஷட்டர்: ₹') + inr(unitBase) + ' × ' + qty + ' &nbsp;→&nbsp; ' + L('Supply + install: ', 'பொருட்கள் + நிறுவல்: ') + '<b>₹' + inr(base) + '</b>' + (gst ? ' &nbsp;·&nbsp; GST 18%: <b>₹' + inr(gstAmt) + '</b>' : '');

        var quoteMsg = '*Supreme Rolling Shutters — Price Enquiry*\n\n' +
            '*Type:* ' + matRaw + '\n' +
            '*Operation:* ' + OP_LABELS[op] + '\n' +
            '*Size:* ' + w + 'ft × ' + h + 'ft (' + area.toFixed(2) + ' sqft each)\n' +
            '*Quantity:* ' + qty + ' shutter' + (qty > 1 ? 's' : '') + '\n' +
            '*Rate:* ₹' + inr(rate) + '/sqft' + (gst ? ' + 18% GST' : '') + '\n' +
            '*Per shutter:* ₹' + inr(unitBase) + '\n' +
            '*Estimated Cost:* ₹' + inr(final) + (gst ? ' (incl. GST)' : '') + '\n\n' +
            'Please arrange a free site visit to confirm the final quote.';
        document.getElementById('c-wa').href = waUrl(quoteMsg);

        var waText = $('#c-wa span');
        var waEl = document.getElementById('c-wa');
        if (waEl) {
            var waIcon = '<i class="fab fa-whatsapp"></i> ';
            if (ta) waEl.innerHTML = waIcon + '<span>' + L('WhatsApp This Quote', 'இந்த மேற்கோளை வாட்ஸ்அப் செய்யவும்') + '</span>';
            else waEl.innerHTML = waIcon + '<span>' + L('WhatsApp This Quote', '') + '</span>';
        }
        document.getElementById('c-idle').style.display = 'none';
        var res = document.getElementById('c-res');
        res.classList.remove('show'); void res.offsetWidth; res.classList.add('show');
        calcExtras.shown = true;

        /* contextual recommendations */
        if (calcRecTimer) clearTimeout(calcRecTimer);
        calcRecTimer = setTimeout(function () {
            calcRecTimer = null;
            if (op === 'motor') showRecommendations('motor', L('Because you selected a motorised shutter', 'நீங்கள் மோட்டார் ஷட்டரைத் தேர்ந்தெடுத்ததால்'));
            else if (/polycarbonate/i.test(matRaw)) showRecommendations('poly', L('Because you selected a polycarbonate shutter', 'நீங்கள் பாலிகார்பனேட் ஷட்டரைத் தேர்ந்தெடுத்ததால்'));
            else showRecommendations(op, L('Recommended with your ' + (SALES_SLABEL[op] || '') + ' shutter', 'உங்கள் ஷட்டருடன் பரிந்துரைக்கப்படுபவை'));
        }, 700);
    }
    window.calcRun = calcRun;

    function initCalculator() {
        buildCalcExtras();
        calcExtras.built = true;
        calcPopulateMat(true);
    }

    /* ─────────────────────── 11. SMART RECOMMENDATIONS ───────────────────── */
    var RECS = {
        motor: [
            { name: 'Heavy-Duty UPS Power Backup', nameTa: 'ஹெவி-டியூட்டி யுபிஎஸ் பேக்கப்', desc: 'Keeps the motor working through power cuts — up to 15 emergency open/close cycles.', descTa: 'மின் தடை காலங்களிலும் மோட்டார் இயங்கும் — 15 அவசர திறப்பு/மூடும் சுழற்சிகள் வரை.', icon: 'fa-battery-full', price: '₹14,500', label: 'Power Backup', labelTa: 'மின்சாரம் பேக்கப்' },
            { name: 'Multi-Channel Smart Remote', nameTa: 'மல்டி-சேனல் ஸ்மார்ட் ரிமோட்', desc: 'Control up to 4 shutters independently with encrypted rolling codes from one handset.', descTa: 'ஒரே ரிமோட் சாதனத்திலிருந்து 4 ஷட்டர்கள் வரை தனித்தனியாக குறியாக்கத்துடன் கட்டுப்படுத்தலாம்.', icon: 'fa-rss', price: '₹2,400', label: 'Access Control', labelTa: 'அணுகல் கட்டுப்பாடு' },
            { name: 'Safety Photo-Beam Sensor', nameTa: 'பாதுகாப்பு போட்டோ-பீம் சென்சார்', desc: 'Stops and reverses the shutter if a person or vehicle crosses the opening.', descTa: 'ஒரு நபர் அல்லது வாகனம் குறுக்கே வந்தால் ஷட்டர் நின்று தானாக மீண்டும் திறக்கும்.', icon: 'fa-shield-halved', price: '₹3,200', label: 'Safety', labelTa: 'பாதுகாப்பு' }
        ],
        gear: [
            { name: 'Heavy-Duty Padlock & Floor Lock', nameTa: 'ஹெவி-டியூட்டி பேட்லாக் & ஃப்ளோர் லாக்', desc: 'Adds a second layer of mechanical security to the bottom rail and guide channel.', descTa: 'கீழ் தண்டவாளம் மற்றும் பக்க வழிகாட்டியில் கூடுதல் இயந்திர பாதுகாப்பைச் சேர்க்கிறது.', icon: 'fa-lock', price: '₹1,800', label: 'Security Plus', labelTa: 'கூடுதல் பாதுகாப்பு' },
            { name: 'Chain Guard Box', nameTa: 'செயின் கார்டு பாக்ஸ்', desc: 'Enclosed chain cover that keeps fingers safe and protects the chain from dust and rust.', descTa: 'விரல்களைப் பாதுகாக்கும் மற்றும் தூசி, துருவிலிருந்து செயினைக் காக்கும் மூடப்பட்ட கவர்.', icon: 'fa-link', price: '₹2,200', label: 'Durability', labelTa: 'நீடித்த உழைப்பு' }
        ],
        manual: [
            { name: 'Annual Maintenance Plan (AMC)', nameTa: 'ஆண்டு பராமரிப்பு திட்டம் (AMC)', desc: 'Two scheduled service visits a year — lubrication, spring tension check and priority repairs.', descTa: 'ஆண்டுக்கு இரண்டு திட்டமிட்ட சேவை வருகைகள் — உயவூட்டல், ஸ்பிரிங் சரிபார்ப்பு மற்றும் முன்னுரிமை பழுதுபார்ப்பு.', icon: 'fa-screwdriver-wrench', price: '₹1,500/yr', label: 'Service', labelTa: 'சேவை' },
            { name: 'Pocket Lift Handle', nameTa: 'பாக்கெட் லிப்ட் ஹேண்டில்', desc: 'Convenient recessed handle for smooth daily push-up operation.', descTa: 'தினசரி எளிதாக புஷ்-அப் செய்ய உதவும் உள்ளமைந்த கைப்பிடி.', icon: 'fa-hand', price: '₹650', label: 'Convenience', labelTa: 'வசதி' }
        ],
        poly: [
            { name: 'UV Clear-Coat Protection', nameTa: 'யுவி க்ளியர்-கோட் பாதுகாப்பு', desc: 'Extends clarity and slows yellowing on polycarbonate slats under strong sunlight.', descTa: 'வெயிலில் பாலிகார்பனேட் தடிமன்களின் தெளிவை நீட்டித்து மஞ்சள் நிறமாவதைத் தாமதப்படுத்துகிறது.', icon: 'fa-sun', price: '₹900', label: 'Finish', labelTa: 'பூச்சு' }
        ],
        'high-risk': [
            { name: 'Mechanical Anti-Lift Lock Profile', nameTa: 'மெக்கானிக்கல் ஆண்டி-லிப்ட் லாக்', desc: 'Interlocking bottom steel profile that stops crowbar lifting from below.', descTa: 'கீழே இருந்து குரோபார் மூலம் ஷட்டரை பலவந்தமாகத் தூக்குவதைத் தடுக்கும் பூட்டு.', icon: 'fa-lock', price: '₹3,500', label: 'Security Plus', labelTa: 'கூடுதல் பாதுகாப்பு' }
        ]
    };
    function showRecommendations(trigger, reason) {
        var container = document.getElementById('recs-container');
        var section = document.getElementById('smart-recs');
        var reasonEl = document.getElementById('recs-reason');
        if (!container || !section) return;
        var items = RECS[trigger] || [];
        if (!items.length) { section.classList.remove('show'); return; }
        if (reasonEl) reasonEl.textContent = reason || L('Based on your selections', 'உங்கள் தேர்வுகளின் அடிப்படையில்');
        var ta = isTa();
        container.innerHTML = '';
        items.forEach(function (item) {
            var card = document.createElement('article');
            card.className = 'rec-card';
            card.innerHTML =
                '<div class="rec-icon"><i class="fas ' + item.icon + '" aria-hidden="true"></i></div>' +
                '<div class="rec-why">' + esc(ta ? item.labelTa : item.label) + '</div>' +
                '<div class="rec-name">' + esc(ta ? item.nameTa : item.name) + '</div>' +
                '<div class="rec-desc">' + esc(ta ? item.descTa : item.desc) + '</div>' +
                '<div class="rec-price">' + esc(item.price) + ' <span>' + L('*approx', '*தோராயமாக') + '</span></div>' +
                '<a href="#contact" class="rec-cta" data-add="' + esc(item.name) + '">' + L('Add To Inquiry', 'விசாரணையில் சேர்') + ' <i class="fas fa-plus" aria-hidden="true"></i></a>';
            container.appendChild(card);
        });
        section.classList.add('show');
        section.dataset.trigger = trigger;
        section.dataset.reasonEn = reason || '';
    }
    function prefillInquiry(extra) {
        var details = document.getElementById('cf-details');
        if (details) {
            var add = '\n' + extra;
            if (details.value.indexOf(extra) === -1) details.value = (details.value.trim() + add).trim();
        }
    }
    function initRecsClicks() {
        document.addEventListener('click', function (e) {
            var add = e.target.closest && e.target.closest('.rec-cta');
            if (!add) return;
            e.preventDefault();
            var name = add.dataset.add || '';
            prefillInquiry(L('Add-on: ', 'கூடுதல்: ') + name);
            var target = document.getElementById('contact');
            if (target) target.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
            setTimeout(function () { var n = document.getElementById('cf-name'); if (n) n.focus({ preventScroll: true }); }, 500);
        });
    }

    /* ─────────────────────────── 12. CONTACT FORM ────────────────────────── */
    window.handleFormSubmit = function (event) {
        event.preventDefault();
        var form = event.target;
        var status = document.getElementById('form-status');
        var submitBtn = form.querySelector('.form-submit');
        var ta = isTa();
        var qtyField = form.elements.quantity;
        var qty = qtyField ? Math.floor(parseFloat(qtyField.value || '1')) : 1;
        if (!(qty >= 1)) qty = 1;
        var data = {
            name: (form.elements.name.value || '').trim(),
            phone: (form.elements.phone.value || '').trim(),
            shutter_type: form.elements.shutter_type.value,
            size: (form.elements.size.value || '').trim(),
            quantity: qty,
            location: (form.elements.location.value || '').trim(),
            details: (form.elements.details.value || '').trim()
        };
        var problems = [];
        if (data.name.length < 2) problems.push(L('your name', 'உங்கள் பெயர்'));
        if (!/^[+]?[0-9 ]{10,14}$/.test(data.phone)) problems.push(L('a valid 10-digit phone number', 'சரியான 10 இலக்க தொலைபேசி எண்'));
        if (!data.shutter_type) problems.push(L('shutter type', 'ஷட்டர் வகை'));
        if (!data.size) problems.push(L('approximate size', 'தோராயமான அளவு'));
        if (!data.location) problems.push(L('town / area', 'நகரம் / பகுதி'));
        if (problems.length) {
            if (status) { status.textContent = L('Please check: ', 'சரிபார்க்கவும்: ') + problems.join(', ') + '.'; status.classList.add('is-error'); }
            var firstBad = ['name', 'phone', 'shutter_type', 'size', 'location'].filter(function (n) { return !form.elements[n].value || (n === 'phone' && !/^[+]?[0-9 ]{10,14}$/.test(form.elements.phone.value.trim())); })[0];
            if (firstBad) form.elements[firstBad].focus();
            return;
        }
        var message =
            '*New Shutter Inquiry*\n\n' +
            '*Name:* ' + data.name + '\n' +
            '*Phone:* ' + data.phone + '\n' +
            '*Shutter Type:* ' + data.shutter_type + '\n' +
            '*Size:* ' + data.size + '\n' +
            '*Quantity:* ' + data.quantity + ' shutter' + (data.quantity > 1 ? 's' : '') + '\n' +
            '*Location:* ' + data.location + '\n' +
            '*Details:* ' + (data.details || 'Not provided');
        var url = waUrl(message);
        var opened = null;
        try { opened = window.open(url, '_blank', 'noopener'); } catch (e) { }
        if (status) {
            status.classList.remove('is-error');
            status.innerHTML = L('Opening WhatsApp with your inquiry… ', 'உங்கள் விசாரணையுடன் வாட்ஸ்அப் திறக்கிறது… ') +
                '<a href="' + url + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">' + L('Tap here if it did not open', 'திறக்கவில்லை என்றால் இங்கே தட்டவும்') + '</a>';
        }
        if (submitBtn) {
            var original = submitBtn.dataset.originalHtml || (submitBtn.dataset.originalHtml = submitBtn.innerHTML);
            submitBtn.innerHTML = '<i class="fas fa-check"></i> ' + L('Inquiry Sent — We\'ll Call You!', 'விசாரணை அனுப்பப்பட்டது — நாங்கள் அழைப்போம்!');
            submitBtn.style.background = '#28a745';
            submitBtn.style.color = '#fff';
            submitBtn.disabled = true;
        }
        setTimeout(function () {
            form.reset();
            if (submitBtn) {
                submitBtn.innerHTML = submitBtn.dataset.originalHtml;
                submitBtn.style.background = '';
                submitBtn.style.color = '';
                submitBtn.disabled = false;
            }
            if (status) status.textContent = '';
        }, 6000);
    };
    function initForm() {
        var form = document.getElementById('contact-form');
        if (!form) return;
        var phone = form.elements.phone;
        if (phone) phone.addEventListener('input', function () {
            phone.removeAttribute('aria-invalid');
            if (phone.value && !/^[+]?[0-9 ]{10,14}$/.test(phone.value.trim())) phone.setAttribute('aria-invalid', 'true');
        });
    }

    /* ─────────────────────── 13. BEFORE / AFTER SLIDERS ──────────────────── */
    function initBeforeAfter() {
        $$('.ba-slider-wrap').forEach(function (slider) {
            var after = slider.querySelector('.ba-after');
            var handle = slider.querySelector('.ba-handle');
            var divider = slider.querySelector('.ba-divider');
            if (!after || !handle || !divider) return;
            var pos = 50;
            var dragging = false;

            function render() {
                after.style.clipPath = 'inset(0 0 0 ' + pos + '%)';
                handle.style.left = pos + '%';
                divider.style.left = pos + '%';
                slider.setAttribute('aria-valuenow', Math.round(pos));
            }
            function setFromClientX(x) {
                var rect = slider.getBoundingClientRect();
                if (!rect.width) return;
                pos = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100));
                render();
            }
            slider.addEventListener('pointerdown', function (e) {
                dragging = true;
                if (slider.setPointerCapture) { try { slider.setPointerCapture(e.pointerId); } catch (err) { } }
                setFromClientX(e.clientX);
            });
            slider.addEventListener('pointermove', function (e) { if (dragging) setFromClientX(e.clientX); });
            var end = function () { dragging = false; };
            slider.addEventListener('pointerup', end);
            slider.addEventListener('pointercancel', end);
            slider.addEventListener('lostpointercapture', end);
            slider.addEventListener('keydown', function (e) {
                var step = e.shiftKey ? 10 : 4;
                if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { pos = Math.max(0, pos - step); render(); e.preventDefault(); }
                else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { pos = Math.min(100, pos + step); render(); e.preventDefault(); }
                else if (e.key === 'Home') { pos = 0; render(); e.preventDefault(); }
                else if (e.key === 'End') { pos = 100; render(); e.preventDefault(); }
            });
            render();
        });
    }

    /* ──────────────────────────── 14. SERVICE MAP ────────────────────────── */
    var DISTRICTS = {
        rajapalayam: { en: 'Rajapalayam', ta: 'ராஜபாளையம்', enDesc: 'Our headquarters and primary fabrication unit. Fastest response time, largest inventory, and direct access to our senior technicians.', taDesc: 'எங்கள் தலைமையகம் மற்றும் முதன்மை உற்பத்தி பிரிவு. அதிவேக பதிலளிப்பு நேரம், மிகப்பெரிய இருப்பு மற்றும் எங்கள் மூத்த தொழில்நுட்ப வல்லுநர்களின் நேரடி அணுகல்.', response: '2hr', responseTa: '2 மணி நேரம்' },
        madurai: { en: 'Madurai', ta: 'மதுரை', enDesc: 'Branch office with full installation capabilities. Serves central Tamil Nadu with dedicated stock and service team.', taDesc: 'முழு நிறுவல் திறன்களைக் கொண்ட கிளை அலுவலகம். அர்ப்பணிக்கப்பட்ட இருப்பு மற்றும் சேவைக் குழுவுடன் மத்திய தமிழ்நாட்டிற்கு சேவை செய்கிறது.', response: '4hr', responseTa: '4 மணி நேரம்' },
        bangalore: { en: 'Bangalore', ta: 'பெங்களூர்', enDesc: 'Branch office at Nelamangala serving Karnataka with sales, site visits and installation support.', taDesc: 'விற்பனை, தள வருகைகள் மற்றும் நிறுவல் ஆதரவுடன் கர்நாடகாவுக்கு சேவை செய்யும் நெலமங்களா கிளை அலுவலகம்.', response: '12hr', responseTa: '12 மணி நேரம்' },
        chennai: { en: 'Chennai', ta: 'சென்னை', enDesc: 'Metropolitan coverage with commercial and industrial focus. Regular dispatch from Rajapalayam HQ.', taDesc: 'வணிக மற்றும் தொழில்துறை மையத்துடன் பெருநகர கவரேஜ். ராஜபாளையம் தலைமையகத்திலிருந்து வழக்கமான விநியோகம்.', response: '24hr', responseTa: '24 மணி நேரம்' },
        coimbatore: { en: 'Coimbatore', ta: 'கோயம்புத்தூர்', enDesc: 'Western Tamil Nadu hub. Strong presence in textile, manufacturing, and retail sectors.', taDesc: 'மேற்கு தமிழ்நாடு மையம். ஜவுளி, உற்பத்தி மற்றும் சில்லறை விற்பனைத் துறைகளில் வலுவான இருப்பு.', response: '12hr', responseTa: '12 மணி நேரம்' },
        trichy: { en: 'Trichy', ta: 'திருச்சி', enDesc: 'Central region coverage. Popular among warehouses, godowns, and industrial clients.', taDesc: 'மத்திய பிராந்திய கவரேஜ். கிடங்குகள், கோடவுன்கள் மற்றும் தொழில்துறை வாடிக்கையாளர்கள் மத்தியில் பிரபலமானது.', response: '8hr', responseTa: '8 மணி நேரம்' },
        salem: { en: 'Salem', ta: 'சேலம்', enDesc: 'Steel city installations with emphasis on heavy-duty and fire-rated shutters.', taDesc: 'ஹெவி-டியூட்டி மற்றும் ஃபயர்-ரேட்டட் ஷட்டர்களுக்கு முக்கியத்துவம் அளிக்கும் எஃகு நகர நிறுவல்கள்.', response: '10hr', responseTa: '10 மணி நேரம்' },
        tirunelveli: { en: 'Tirunelveli', ta: 'திருநெல்வேலி', enDesc: 'Southern district served directly from Rajapalayam HQ. High satisfaction in retail segment.', taDesc: 'தெற்கு மாவட்டம் ராஜபாளையம் தலைமையகத்திலிருந்து நேரடியாக சேவை செய்யப்படுகிறது. சில்லறை விற்பனை பிரிவில் அதிக திருப்தி.', response: '6hr', responseTa: '6 மணி நேரம்' },
        vellore: { en: 'Vellore', ta: 'வேலூர்', enDesc: 'Northern Tamil Nadu reach. Growing presence in commercial and pharmaceutical sectors.', taDesc: 'வடக்கு தமிழ்நாடு கவரேஜ். வணிக மற்றும் மருந்துத் துறைகளில் வளர்ந்து வரும் இருப்பு.', response: '18hr', responseTa: '18 மணி நேரம்' }
    };
    var currentDistrict = null;
    function renderDistrict(name, node) {
        var d = DISTRICTS[name];
        if (!d) return;
        var ta = isTa();
        currentDistrict = name;
        $$('.map-node').forEach(function (n) {
            var on = n === node || n.dataset.district === name;
            n.classList.toggle('active', on);
            n.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var card = document.getElementById('map-district-card');
        var def = document.getElementById('map-default-card');
        document.getElementById('district-name').textContent = ta ? d.ta : d.en;
        document.getElementById('district-desc').textContent = ta ? d.taDesc : d.enDesc;
        if (node) {
            document.getElementById('district-installs').textContent = inr(node.dataset.installs || 0);
            document.getElementById('district-clients').textContent = inr(node.dataset.clients || 0);
        }
        document.getElementById('district-response').textContent = ta ? d.responseTa : d.response;
        var cta = document.getElementById('district-cta');
        if (cta) cta.innerHTML = (ta ? d.ta + ' இல் மேற்கோள் பெறுக' : 'Get Quote in ' + d.en) + ' <i class="fas fa-arrow-right"></i>';
        if (def) def.style.display = 'none';
        if (card) card.style.display = 'block';
    }
    function resetDistrict() {
        currentDistrict = null;
        $$('.map-node').forEach(function (n) { n.classList.remove('active'); n.setAttribute('aria-pressed', 'false'); });
        var card = document.getElementById('map-district-card');
        var def = document.getElementById('map-default-card');
        if (card) card.style.display = 'none';
        if (def) def.style.display = '';
    }
    function initServiceMap() {
        $$('.map-node').forEach(function (node) {
            node.setAttribute('aria-pressed', 'false');
            node.addEventListener('click', function () {
                renderDistrict(node.dataset.district, node);
                if (node.dataset.district === 'madurai') {
                    setTimeout(function () { showRecommendations('high-risk', L("Since you're interested in Madurai network services", 'நீங்கள் மதுரை சேவையில் ஆர்வம் காட்டுவதால்')); }, 600);
                }
            });
        });
        var back = document.getElementById('district-back');
        if (back) back.addEventListener('click', resetDistrict);
    }

    /* ───────────────────────── 15. SHUTTER STAGE ─────────────────────────── */
    var STAGE_LABELS = {
        manual: ['Manual Mode', 'மேனுவல் முறை'],
        gear: ['Gear System', 'கியர் அமைப்பு'],
        motor: ['Electric Motor', 'மின்சார மோட்டார்']
    };
    var stageMech = 'manual';
    function updateStageBadge() {
        var badge = document.getElementById('type-badge');
        var stage = document.getElementById('main-shutter-img');
        if (badge) badge.textContent = L(STAGE_LABELS[stageMech][0], STAGE_LABELS[stageMech][1]);
        if (stage) stage.dataset.mechanism = stageMech;
    }
    window.updateShutter = function (type, label, element) {
        var stage = document.getElementById('main-shutter-img');
        if (!stage) return;
        stageMech = type;
        stage.dataset.mechanism = type;
        $$('.config-btn').forEach(function (btn) {
            var active = btn === element;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateStageBadge();
        if (window.SupremeStage) window.SupremeStage.setMotion('auto');
    };
    window.applyTint = function (name, btn) {
        var stage = document.getElementById('main-shutter-img');
        if (!stage) return;
        var tint = typeof name === 'string' ? name : 'SILVER';
        stage.dataset.tint = tint;
        stage.style.setProperty('--shutter-tint', (CONCEPT_TINTS[tint] || '#aeb3b5'));
        $$('.swatch').forEach(function (s) {
            var active = s === btn || (!btn && s.dataset.tint === tint);
            s.classList.toggle('active', active);
            s.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    };
    window.enquireAboutBuild = function () {
        var sel = document.getElementById('cf-type');
        if (sel) {
            var map = { manual: 3, gear: 2, motor: 1 };
            var idx = map[stageMech] || 0;
            if (sel.options[idx]) sel.selectedIndex = idx;
        }
        var tintBtn = document.querySelector('.swatch.active');
        var tint = tintBtn ? tintBtn.dataset.tint : 'SILVER';
        var mechLabel = L({ manual: 'Manual Push', gear: 'Gear Box', motor: 'Electric Motor' }[stageMech],
            { manual: 'மேனுவல் புஷ்', gear: 'கியர் பாக்ஸ்', motor: 'மின்சார மோட்டார்' }[stageMech]);
        prefillInquiry(L('Configured build: ', 'வடிவமைப்பு: ') + mechLabel + ', ' + tint + L(' finish', ' நிறம்'));
        var target = document.getElementById('contact');
        if (target) target.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
        setTimeout(function () { var n = document.getElementById('cf-name'); if (n) n.focus({ preventScroll: true }); }, 500);
    };

    /* ───────────────────── 16. CONCEPT STUDIO (canvas) ───────────────────── */
    var CONCEPT_TINTS = { 'SILVER': '#aeb3b5', 'SANDSTONE': '#d9c9a3', 'OCEAN BLUE': '#2f6fa3', 'FOREST GREEN': '#3f6b4f', 'OXIDE RED': '#8d2a2f', 'CHARCOAL': '#3a3d40' };
    var concept = {
        img: null, file: null, mech: 'manual', tint: 'SILVER',
        rect: { x: 0.22, y: 0.30, w: 0.56, h: 0.60 },
        canvas: null, ctx: null, visible: false, drag: null, hasPhoto: false
    };
    function hexToRgb(hex) {
        var h = hex.replace('#', '');
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        var n = parseInt(h, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    function mix(hex, target, amt) {
        var a = hexToRgb(hex), b = hexToRgb(target);
        return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * amt) + ',' + Math.round(a[1] + (b[1] - a[1]) * amt) + ',' + Math.round(a[2] + (b[2] - a[2]) * amt) + ')';
    }
    function roundRect(ctx, x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    }
    function drawDemoStorefront(ctx, cw, ch) {
        var sky = ctx.createLinearGradient(0, 0, 0, ch * 0.25);
        sky.addColorStop(0, '#9fb4c7'); sky.addColorStop(1, '#cfd8de');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, cw, ch);
        var wall = ctx.createLinearGradient(0, ch * 0.18, 0, ch * 0.86);
        wall.addColorStop(0, '#d9d4c8'); wall.addColorStop(1, '#b8b1a2');
        ctx.fillStyle = wall; ctx.fillRect(0, ch * 0.18, cw, ch * 0.68);
        ctx.fillStyle = '#14181c'; ctx.fillRect(cw * 0.26, ch * 0.2, cw * 0.48, ch * 0.075);
        ctx.fillStyle = '#e8bd45';
        ctx.font = '700 ' + Math.round(ch * 0.034) + 'px "DM Mono", monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('SUPREME STORE', cw * 0.5, ch * 0.238);
        ctx.fillStyle = '#2a2c2f'; ctx.fillRect(cw * 0.19, ch * 0.28, cw * 0.62, ch * 0.66);
        ctx.fillStyle = '#191b1d'; ctx.fillRect(cw * 0.21, ch * 0.30, cw * 0.58, ch * 0.64);
        var pv = ctx.createLinearGradient(0, ch * 0.86, 0, ch);
        pv.addColorStop(0, '#8f8c85'); pv.addColorStop(1, '#5d5b56');
        ctx.fillStyle = pv; ctx.fillRect(0, ch * 0.86, cw, ch * 0.14);
        ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, ch * 0.86); ctx.lineTo(cw, ch * 0.86); ctx.stroke();
        var sh = ctx.createLinearGradient(0, ch * 0.18, cw, ch * 0.18);
        sh.addColorStop(0, 'rgba(0,0,0,.12)'); sh.addColorStop(0.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.12)');
        ctx.fillStyle = sh; ctx.fillRect(0, ch * 0.18, cw, ch * 0.68);
    }
    function drawShutter(ctx, x, y, w, h, tint, mech) {
        var railW = Math.max(7, w * 0.032);
        var hoodH = Math.max(12, h * 0.075);
        var botH = Math.max(9, h * 0.048);

        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,.6)';
        ctx.shadowBlur = Math.max(14, w * 0.05);
        ctx.shadowOffsetY = Math.max(4, h * 0.015);
        ctx.fillStyle = '#111';
        ctx.fillRect(x - railW, y - hoodH, w + railW * 2, h + hoodH);
        ctx.restore();

        var rows = Math.max(8, Math.round(h / 22));
        var slatH = h / rows;
        var light = mix(tint, '#ffffff', 0.42), mid = tint, dark = mix(tint, '#000000', 0.55), deeper = mix(tint, '#000000', 0.72);
        for (var i = 0; i < rows; i++) {
            var sy = y + i * slatH;
            var g = ctx.createLinearGradient(0, sy, 0, sy + slatH);
            g.addColorStop(0, light); g.addColorStop(0.28, mid); g.addColorStop(0.82, dark); g.addColorStop(1, deeper);
            ctx.fillStyle = g;
            ctx.fillRect(x, sy, w, slatH + 0.5);
            ctx.fillStyle = 'rgba(255,255,255,.22)';
            ctx.fillRect(x, sy + 0.8, w, Math.max(1, slatH * 0.06));
            ctx.fillStyle = 'rgba(0,0,0,.35)';
            ctx.fillRect(x, sy + slatH - Math.max(1.2, slatH * 0.08), w, Math.max(1.2, slatH * 0.08));
        }
        var topSh = ctx.createLinearGradient(0, y, 0, y + h * 0.18);
        topSh.addColorStop(0, 'rgba(0,0,0,.5)'); topSh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = topSh; ctx.fillRect(x, y, w, h * 0.18);
        var sideL = ctx.createLinearGradient(x, 0, x + w * 0.06, 0);
        sideL.addColorStop(0, 'rgba(0,0,0,.35)'); sideL.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sideL; ctx.fillRect(x, y, w * 0.06, h);
        var sideR = ctx.createLinearGradient(x + w, 0, x + w - w * 0.06, 0);
        sideR.addColorStop(0, 'rgba(0,0,0,.3)'); sideR.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sideR; ctx.fillRect(x + w - w * 0.06, y, w * 0.06, h);
        var gloss = ctx.createLinearGradient(x, y, x + w, y + h);
        gloss.addColorStop(0, 'rgba(255,255,255,0)'); gloss.addColorStop(0.42, 'rgba(255,255,255,.10)'); gloss.addColorStop(0.5, 'rgba(255,255,255,0)');
        ctx.fillStyle = gloss; ctx.fillRect(x, y, w, h);

        var by = y + h - botH;
        var bg = ctx.createLinearGradient(0, by, 0, by + botH);
        bg.addColorStop(0, mix(tint, '#000000', 0.25)); bg.addColorStop(0.35, mix(tint, '#000000', 0.62)); bg.addColorStop(1, mix(tint, '#000000', 0.78));
        ctx.fillStyle = bg; ctx.fillRect(x - 2, by, w + 4, botH);
        ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x - 2, by + 1, w + 4, 1.5);
        var lw = Math.max(26, w * 0.09);
        ctx.fillStyle = 'rgba(0,0,0,.65)';
        roundRect(ctx, x + w / 2 - lw / 2, by + botH * 0.28, lw, botH * 0.44, 3); ctx.fill();
        ctx.fillStyle = 'rgba(232,189,69,.9)';
        ctx.beginPath(); ctx.arc(x + w / 2, by + botH * 0.5, Math.max(2.5, botH * 0.14), 0, Math.PI * 2); ctx.fill();

        [x - railW, x + w].forEach(function (rx) {
            var rg = ctx.createLinearGradient(rx, 0, rx + railW, 0);
            rg.addColorStop(0, mix(tint, '#000000', 0.78)); rg.addColorStop(0.45, mix(tint, '#000000', 0.35)); rg.addColorStop(1, mix(tint, '#000000', 0.7));
            ctx.fillStyle = rg;
            ctx.fillRect(rx, y - hoodH * 0.35, railW, h + hoodH * 0.35);
        });

        var hg = ctx.createLinearGradient(0, y - hoodH, 0, y);
        hg.addColorStop(0, mix(tint, '#ffffff', 0.25)); hg.addColorStop(0.45, mix(tint, '#000000', 0.22)); hg.addColorStop(1, mix(tint, '#000000', 0.62));
        ctx.fillStyle = hg;
        roundRect(ctx, x - railW * 1.35, y - hoodH, w + railW * 2.7, hoodH, 3); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(x - railW, y - 1); ctx.lineTo(x + w + railW, y - 1); ctx.stroke();
        ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(x - railW * 1.35, y - 2, w + railW * 2.7, 2);

        if (mech === 'gear') {
            var gw = Math.max(22, w * 0.075), gh = Math.max(30, h * 0.12);
            var gx = x - railW - gw - 4, gy = y + h * 0.46;
            var gg = ctx.createLinearGradient(gx, gy, gx + gw, gy + gh);
            gg.addColorStop(0, '#4a4f54'); gg.addColorStop(0.5, '#22262a'); gg.addColorStop(1, '#3a3e42');
            ctx.fillStyle = gg; roundRect(ctx, gx, gy, gw, gh, 4); ctx.fill();
            ctx.strokeStyle = '#e8bd45'; ctx.lineWidth = 2; roundRect(ctx, gx, gy, gw, gh, 4); ctx.stroke();
            ctx.strokeStyle = '#e8bd45'; ctx.lineWidth = Math.max(2.5, gw * 0.1); ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(gx + gw * 0.5, gy + gh * 0.5); ctx.lineTo(gx - gw * 0.55, gy + gh * 0.75); ctx.stroke();
            ctx.fillStyle = '#e8bd45'; ctx.beginPath(); ctx.arc(gx + gw * 0.5, gy + gh * 0.5, gw * 0.18, 0, Math.PI * 2); ctx.fill();
        } else if (mech === 'motor') {
            var mw = Math.max(30, w * 0.11), mh = Math.max(12, hoodH * 0.78);
            var mx = x + w - mw - railW * 0.4, my = y - hoodH + (hoodH - mh) / 2;
            var mg = ctx.createLinearGradient(0, my, 0, my + mh);
            mg.addColorStop(0, '#55595e'); mg.addColorStop(1, '#1d2023');
            ctx.fillStyle = mg; roundRect(ctx, mx, my, mw, mh, 3); ctx.fill();
            ctx.strokeStyle = '#e8bd45'; ctx.lineWidth = 1.6; roundRect(ctx, mx, my, mw, mh, 3); ctx.stroke();
            ctx.beginPath(); ctx.arc(mx + mw * 0.5, my + mh * 0.5, Math.min(mw, mh) * 0.28, 0, Math.PI * 2); ctx.stroke();
            var sw = Math.max(18, w * 0.05), shh = Math.max(30, h * 0.09);
            var sx = x + w + railW + 8, sy = y + h * 0.5;
            ctx.fillStyle = '#1b1e21'; roundRect(ctx, sx, sy, sw, shh, 3); ctx.fill();
            ctx.strokeStyle = '#e8bd45'; ctx.lineWidth = 1.4; roundRect(ctx, sx, sy, sw, shh, 3); ctx.stroke();
            ctx.fillStyle = '#e8bd45';
            [0.25, 0.5, 0.75].forEach(function (p) { ctx.beginPath(); ctx.arc(sx + sw / 2, sy + shh * p, Math.max(1.6, sw * 0.11), 0, Math.PI * 2); ctx.fill(); });
        } else {
            ctx.fillStyle = 'rgba(232,189,69,.85)';
            roundRect(ctx, x + w * 0.5 - lw * 0.9, by - 1, lw * 1.8, Math.max(4, botH * 0.32), 2); ctx.fill();
        }

        ctx.save();
        ctx.strokeStyle = 'rgba(232,189,69,.9)'; ctx.lineWidth = 2; ctx.setLineDash([9, 6]);
        ctx.strokeRect(x - railW * 1.35, y - hoodH, w + railW * 2.7, h + hoodH);
        ctx.setLineDash([]);
        var hs = Math.max(16, w * 0.035);
        ctx.fillStyle = '#e8bd45';
        roundRect(ctx, x + w + railW * 1.35 - hs / 2, y + h - hs / 2, hs, hs, 3); ctx.fill();
        ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5;
        ctx.strokeRect(x + w + railW * 1.35 - hs / 2, y + h - hs / 2, hs, hs);
        ctx.restore();
    }
    function drawConcept() {
        var c = concept.canvas, ctx = concept.ctx;
        if (!c || !ctx) return;
        var cw = c.width, ch = c.height;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        if (concept.img) {
            var iw = concept.img.naturalWidth, ih = concept.img.naturalHeight;
            var s = Math.max(cw / iw, ch / ih);
            var dw = iw * s, dh = ih * s;
            ctx.drawImage(concept.img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
        } else {
            drawDemoStorefront(ctx, cw, ch);
        }
        var r = concept.rect;
        drawShutter(ctx, r.x * cw, r.y * ch, r.w * cw, r.h * ch, CONCEPT_TINTS[concept.tint] || '#aeb3b5', concept.mech);
    }
    function conceptNotes() {
        var el = document.getElementById('shutter-notes');
        return el ? (el.value || '').trim() : '';
    }
    function refreshConceptTexts() {
        var status = document.getElementById('ai-result-status');
        if (!status) return;
        if (!concept.visible) return;
        status.textContent = L('Concept ready', 'கான்செப்ட் தயார்');
        var msg = document.getElementById('ai-result-message');
        if (msg) {
            msg.textContent = concept.hasPhoto
                ? L('Mock-up generated from your photo. Drag the shutter to fine-tune its position, then send the design to us on WhatsApp for a site-verified quote.',
                    'உங்கள் புகைப்படத்திலிருந்து மாக்அப் உருவாக்கப்பட்டது. ஷட்டரின் நிலையை இழுத்து சரிசெய்து, தளத்தில் உறுதி செய்யப்பட்ட மேற்கோளுக்கு வடிவமைப்பை வாட்ஸ்அப்பில் அனுப்பவும்.')
                : L('Demo storefront preview. Upload a photo of your own shop to see the shutter on your building — your photo never leaves this page.',
                    'டெமோ கடை முகப்பு முன்னோட்டம். உங்கள் கடையின் புகைப்படத்தைப் பதிவேற்றி உங்கள் கட்டிடத்தில் ஷட்டரைக் காணவும் — உங்கள் புகைப்படம் இந்தப் பக்கத்தை விட்டு வெளியே செல்லாது.');
        }
        var dl = document.getElementById('ai-result-download');
        if (dl) { try { dl.href = concept.canvas.toDataURL('image/png'); } catch (e) { } }
        var wa = document.getElementById('ai-result-wa');
        if (wa) {
            var notes = conceptNotes();
            wa.href = waUrl(L(
                'Hi Supreme Rolling Shutters, here is my shutter concept.\n\n*Mechanism:* ' + ({ manual: 'Manual Push', gear: 'Gear Operated', motor: 'Electric Motor' })[concept.mech] + '\n*Finish:* ' + concept.tint + (notes ? '\n*Notes:* ' + notes : '') + '\n\nPlease arrange a free site visit.',
                'வணக்கம் சுப்ரீம் ரோலிங் ஷட்டர்கள், இது எனது ஷட்டர் கான்செப்ட்.\n\n*இயக்க முறை:* ' + ({ manual: 'கைமுறை புஷ்', gear: 'கியர் இயக்கம்', motor: 'மின்சார மோட்டார்' })[concept.mech] + '\n*நிறம்:* ' + concept.tint + (notes ? '\n*குறிப்பு:* ' + notes : '') + '\n\nஇலவச தள வருகை ஏற்பாடு செய்யுங்கள்.'
            ));
        }
    }
    function showConceptPanel() {
        var panel = document.getElementById('ai-shutter-result');
        if (!panel) return;
        concept.visible = true;
        panel.classList.add('is-visible');
        panel.style.display = 'block';
    }
    function initConceptStudio() {
        concept.canvas = document.getElementById('concept-canvas');
        if (!concept.canvas) return;
        concept.ctx = concept.canvas.getContext('2d');

        var upload = document.getElementById('shop-photo-upload');
        var preview = document.getElementById('shop-photo-preview');
        var photoStatus = document.getElementById('shop-photo-status');
        if (upload) upload.addEventListener('change', function () {
            var file = upload.files && upload.files[0];
            if (!file) return;
            if (['image/jpeg', 'image/png', 'image/webp'].indexOf(file.type) === -1) {
                upload.value = '';
                photoStatus.textContent = L('Please choose a JPG, PNG or WebP image.', 'JPG, PNG அல்லது WebP படத்தைத் தேர்ந்தெடுக்கவும்.');
                return;
            }
            if (file.size > 8 * 1024 * 1024) {
                upload.value = '';
                photoStatus.textContent = L('That image is over 8 MB. Choose a smaller photo.', 'இந்தப் படம் 8 MB-க்கு மேல் உள்ளது. சிறிய புகைப்படத்தைத் தேர்ந்தெடுக்கவும்.');
                return;
            }
            var reader = new FileReader();
            reader.onload = function () {
                var img = new Image();
                img.onload = function () {
                    concept.img = img; concept.file = file; concept.hasPhoto = true;
                    if (preview) { preview.src = img.src; preview.hidden = false; }
                    photoStatus.textContent = file.name + L(' selected. Your photo stays on this page.', ' தேர்ந்தெடுக்கப்பட்டது. உங்கள் புகைப்படம் இந்தப் பக்கத்திலேயே இருக்கும்.');
                    if (concept.visible) { drawConcept(); refreshConceptTexts(); }
                };
                img.onerror = function () { photoStatus.textContent = L('Could not read that image. Please try another file.', 'இந்தப் படத்தைப் படிக்க முடியவில்லை. வேறு கோப்பை முயற்சிக்கவும்.'); };
                img.src = String(reader.result || '');
            };
            reader.onerror = function () { photoStatus.textContent = L('Could not read that image. Please try another file.', 'இந்தப் படத்தைப் படிக்க முடியவில்லை. வேறு கோப்பை முயற்சிக்கவும்.'); };
            reader.readAsDataURL(file);
        });

        $$('input[name="ai-mechanism"]').forEach(function (input) {
            input.addEventListener('change', function () {
                concept.mech = input.value;
                $$('.ai-option').forEach(function (label) {
                    label.classList.toggle('is-active', label.querySelector('input').checked);
                });
                if (concept.visible) { drawConcept(); refreshConceptTexts(); }
            });
        });

        $$('#concept-tints .concept-tint').forEach(function (btn) {
            btn.addEventListener('click', function () {
                concept.tint = btn.dataset.tint;
                $$('#concept-tints .concept-tint').forEach(function (b) {
                    b.classList.toggle('is-active', b === btn);
                    b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
                });
                if (concept.visible) { drawConcept(); refreshConceptTexts(); }
            });
        });

        var gen = document.getElementById('generate-shutter-btn');
        if (gen) gen.addEventListener('click', function () {
            showConceptPanel();
            drawConcept();
            refreshConceptTexts();
            setTimeout(function () {
                var panel = document.getElementById('ai-shutter-result');
                if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'nearest' });
            }, 80);
        });
        var reset = document.getElementById('ai-result-reset');
        if (reset) reset.addEventListener('click', function () {
            concept.rect = { x: 0.22, y: 0.30, w: 0.56, h: 0.60 };
            drawConcept(); refreshConceptTexts();
        });
        var notes = document.getElementById('shutter-notes');
        if (notes) notes.addEventListener('input', function () { if (concept.visible) refreshConceptTexts(); });

        var cvs = concept.canvas;
        function toCanvas(e) {
            var r = cvs.getBoundingClientRect();
            return { x: (e.clientX - r.left) * (cvs.width / r.width), y: (e.clientY - r.top) * (cvs.height / r.height) };
        }
        function handleHot(p) {
            var r = concept.rect;
            var hx = (r.x + r.w) * cvs.width + 10, hy = (r.y + r.h) * cvs.height + 10;
            return Math.abs(p.x - hx) < 34 && Math.abs(p.y - hy) < 34;
        }
        cvs.addEventListener('pointerdown', function (e) {
            if (!concept.visible) return;
            var p = toCanvas(e), r = concept.rect;
            var inX = p.x >= r.x * cvs.width - 24 && p.x <= (r.x + r.w) * cvs.width + 24;
            var inY = p.y >= r.y * cvs.height - 24 && p.y <= (r.y + r.h) * cvs.height + 24;
            if (handleHot(p)) concept.drag = { mode: 'resize', ox: p.x, oy: p.y, r: { x: r.x, y: r.y, w: r.w, h: r.h } };
            else if (inX && inY) concept.drag = { mode: 'move', ox: p.x, oy: p.y, r: { x: r.x, y: r.y, w: r.w, h: r.h } };
            if (concept.drag) { try { cvs.setPointerCapture(e.pointerId); } catch (err) { } e.preventDefault(); }
        });
        cvs.addEventListener('pointermove', function (e) {
            if (!concept.visible) return;
            if (!concept.drag) { cvs.style.cursor = handleHot(toCanvas(e)) ? 'nwse-resize' : 'grab'; return; }
            var p = toCanvas(e), d = concept.drag, cw = cvs.width, ch = cvs.height;
            var dx = (p.x - d.ox) / cw, dy = (p.y - d.oy) / ch;
            if (d.mode === 'move') {
                concept.rect.x = Math.max(0, Math.min(1 - d.r.w, d.r.x + dx));
                concept.rect.y = Math.max(0, Math.min(1 - d.r.h, d.r.y + dy));
            } else {
                concept.rect.w = Math.max(0.15, Math.min(1 - d.r.x, d.r.w + dx));
                concept.rect.h = Math.max(0.15, Math.min(1 - d.r.y, d.r.h + dy));
            }
            drawConcept();
        });
        var endDrag = function () { if (concept.drag) { concept.drag = null; refreshConceptTexts(); } };
        cvs.addEventListener('pointerup', endDrag);
        cvs.addEventListener('pointercancel', endDrag);
        cvs.addEventListener('keydown', function (e) {
            if (!concept.visible) return;
            var step = e.shiftKey ? 0.04 : 0.01, r = concept.rect, hit = true;
            if (e.key === 'ArrowLeft') r.x = Math.max(0, r.x - step);
            else if (e.key === 'ArrowRight') r.x = Math.min(1 - r.w, r.x + step);
            else if (e.key === 'ArrowUp') r.y = Math.max(0, r.y - step);
            else if (e.key === 'ArrowDown') r.y = Math.min(1 - r.h, r.y + step);
            else hit = false;
            if (hit) { e.preventDefault(); drawConcept(); refreshConceptTexts(); }
        });
    }

    /* ──────────────────────── 17. TESTIMONIALS MARQUEE ───────────────────── */
    function initTestimonials() {
        var track = document.querySelector('.testi-track');
        if (!track) return;
        var cards = $$('.testi-card', track);
        if (!cards.length) return;
        cards.forEach(function (c) {
            var clone = c.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.dataset.clone = '1';
            track.appendChild(clone);
        });
    }

    /* ─────────────────────── 18. OBSERVERS & FOOTER ──────────────────────── */
    function initObservers() {
        var table = document.getElementById('cmpTable');
        if (table && 'IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                if (!entries[0].isIntersecting) return;
                $$('tbody tr', table).forEach(function (row, i) { setTimeout(function () { row.classList.add('row-visible'); }, Math.min(i * 70, 500)); });
                $$('.cmp-bar', table).forEach(function (b) { b.classList.add('animated'); });
                io.disconnect();
            }, { threshold: 0.15 });
            io.observe(table);
        }
        var tb = document.getElementById('trustBar');
        if (tb) tb.classList.add('tb-visible');
        var fy = document.getElementById('footer-year');
        if (fy) fy.textContent = String(new Date().getFullYear());
    }

    /* ──────────────────────── 19. DYNAMIC UI REFRESH ─────────────────────── */
    var appReady = false;
    var stageMotionStarted = false;
    refreshDynamicUI = function () {
        if (!appReady) return;
        var gstText = document.getElementById('c-gst-text');
        if (gstText) gstText.textContent = L('Add 18% GST to estimate', 'மதிப்பீட்டில் 18% GST சேர்க்கவும்');
        var runBtn = document.getElementById('calc-run-btn-txt');
        if (runBtn) runBtn.innerHTML = '<i class="fas fa-calculator"></i> ' + L('Calculate My Price', 'விலையைக் கணக்கிடுங்கள்');
        var op = document.getElementById('c-op');
        if (op && op.value) calcPopulateMat(true);
        var cp = document.getElementById('c-copy');
        if (cp) cp.innerHTML = '<i class="far fa-copy"></i> <span>' + L('Copy', 'நகலெடு') + '</span>';
        if (calcExtras.shown) calcRun();
        if (currentDistrict) renderDistrict(currentDistrict, document.querySelector('.map-node.active'));
        var recSec = document.getElementById('smart-recs');
        if (recSec && recSec.classList.contains('show') && recSec.dataset.trigger) {
            var trigger = recSec.dataset.trigger;
            var reasons = {
                motor: ['Because you selected a motorised shutter', 'நீங்கள் மோட்டார் ஷட்டரைத் தேர்ந்தெடுத்ததால்'],
                poly: ['Because you selected a polycarbonate shutter', 'நீங்கள் பாலிகார்பனேட் ஷட்டரைத் தேர்ந்தெடுத்ததால்'],
                manual: ['Recommended with your Manual shutter', 'உங்கள் மேனுவல் ஷட்டருடன் பரிந்துரைக்கப்படுபவை'],
                gear: ['Recommended with your Gear shutter', 'உங்கள் கியர் ஷட்டருடன் பரிந்துரைக்கப்படுபவை'],
                'high-risk': ["Since you're interested in Madurai network services", 'நீங்கள் மதுரை சேவையில் ஆர்வம் காட்டுவதால்']
            }[trigger];
            if (reasons) showRecommendations(trigger, L(reasons[0], reasons[1]));
        }
        updateStageBadge();
        if (window.SupremeStage && !stageMotionStarted) { window.SupremeStage.setMotion('auto'); stageMotionStarted = true; }
        refreshConceptTexts();
        var cfBtn = document.querySelector('#contact-form .form-submit');
        if (cfBtn && !cfBtn.disabled) {
            cfBtn.innerHTML = '<i class="fas fa-paper-plane"></i> ' + L('Send Inquiry', 'விசாரணையை அனுப்பவும்');
            cfBtn.dataset.originalHtml = cfBtn.innerHTML;
        }
        var ps = document.getElementById('shop-photo-status');
        if (ps && !concept.hasPhoto) ps.textContent = L('No photo selected. JPG, PNG or WebP; up to 8 MB. No photo? A demo storefront is used.', 'புகைப்படம் தேர்ந்தெடுக்கப்படவில்லை. JPG, PNG அல்லது WebP; அதிகபட்சம் 8 MB. புகைப்படம் இல்லையா? டெமோ கடை முகப்பு பயன்படுத்தப்படும்.');
    };

    /* ────────────────────────────── 20. INIT ─────────────────────────────── */
    function init() {
        initCounters();
        appReady = true;
        var saved = store.get('supreme-lang', 'en');
        applyLang(saved === 'ta' ? 'ta' : 'en');
        initReveals();
        initScrollSpy();
        initFAQ();
        initSpotlights();
        initCalculator();
        initRecsClicks();
        initForm();
        initBeforeAfter();
        initServiceMap();
        updateStageBadge();
        initConceptStudio();
        initTestimonials();
        initObservers();
        onScroll();
        refreshDynamicUI();
        if (window.ScrollTrigger && ScrollTrigger.refresh) setTimeout(function () { try { ScrollTrigger.refresh(); } catch (e) { } }, 700);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
