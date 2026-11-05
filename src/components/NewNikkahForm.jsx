import React, { useState } from 'react';
import { 
  FileCheck, 
  User, 
  Users, 
  Coins, 
  Camera, 
  Upload, 
  ArrowRight, 
  ArrowLeft, 
  Save, 
  Sparkles, 
  CheckCircle2, 
  Trash2, 
  Calendar, 
  Clock, 
  MapPin, 
  X, 
  Phone, 
  MoonStar, 
  Receipt, 
  CheckSquare, 
  Image as ImageIcon, 
  Layers, 
  ListOrdered, 
  Eye, 
  Building, 
  UserCheck,
  ShieldCheck,
  FolderArchive,
  HeartHandshake,
  Check
} from 'lucide-react';
import { compressAndMakeTransparent, compressImage } from '../utils/imageCompressor';
import { formatCNIC, formatPhone, getHijriDate, calculateDetailedAge, formatPKDate } from '../utils/dateUtils';

// پانچ منطقی، یکساں اور باضابطہ مراحل
const FORM_STEPS = [
  { id: 1, title: 'مقام و رجسٹریشن', sub: 'کوائفِ اندراج، نکاح خواں و فیس' },
  { id: 2, title: 'دولہا کے کوائف', sub: 'نام، والد، عمر، ازدواجی حیثیت و وکیل' },
  { id: 3, title: 'دلہن کے کوائف', sub: 'نام، والد، عمر، وکیلِ دلہن و گواہان تقرر' },
  { id: 4, title: 'شادی کے گواہان و مہر', sub: 'شرعی گواہان، حق مہر و شرائط' },
  { id: 5, title: 'دستخط، مہر و حلف نامہ', sub: 'دستخط، شناختی کارڈز و حلف نامہ' }
];

export default function NewNikkahForm({ 
  onSave, 
  onCancel, 
  initialData = null,
  profile
}) {
  // بنیادی ابتدائی ڈیٹا
  const [formData, setFormData] = useState(() => {
    if (initialData) {
      return {
        ...initialData,
        hijriDate: initialData.hijriDate || getHijriDate(initialData.nikkahDate),
        registrationDate: initialData.registrationDate || initialData.nikkahDate || new Date().toISOString().slice(0, 10),
        groom: {
          name: '',
          fatherName: '',
          fatherCnic: '',
          cnic: '',
          dob: '',
          age: '',
          ageFull: '',
          maritalStatus: 'کنوارا',
          phone: '',
          address: '',
          childrenCount: '',
          childrenNames: '',
          existingWives: 'نہیں',
          secondMarriagePermission: 'نہیں',
          permissionLetterNoAndDate: '',
          hasVakil: false,
          vakilName: '',
          vakilFatherName: '',
          vakilCnic: '',
          vakilPhone: '',
          vakilAddress: '',
          hasVakilWitnesses: false,
          vakilWitness1: { name: '', fatherName: '', cnic: '', address: '' },
          vakilWitness2: { name: '', fatherName: '', cnic: '', address: '' },
          ...initialData.groom
        },
        bride: {
          name: '',
          fatherName: '',
          fatherCnic: '',
          cnic: '',
          dob: '',
          age: '',
          ageFull: '',
          maritalStatus: 'کنواری',
          phone: '',
          address: '',
          hasChildren: false,
          childrenCount: '',
          childrenNames: '',
          // دلہن کے وکیل کا ہونا اور وکیل کے گواہوں کا ہونا لازمی ہے
          hasVakil: true,
          vakilName: '',
          vakilFatherName: '',
          vakilCnic: '',
          vakilPhone: '',
          vakilAddress: '',
          hasVakilWitnesses: true,
          vakilWitness1: { name: '', fatherName: '', cnic: '', address: '', relation: '' },
          vakilWitness2: { name: '', fatherName: '', cnic: '', address: '', relation: '' },
          ...initialData.bride
        },
        nikkahKhawan: {
          name: initialData.nikkahKhawan?.name || (initialData.officiantType === 'guest' ? initialData.guestOfficiant?.name : (profile?.name || 'مولانا قاری محمد اسماعیل صدیقی')),
          fatherName: initialData.nikkahKhawan?.fatherName || (initialData.officiantType === 'guest' ? initialData.guestOfficiant?.fatherName : (profile?.fatherName || 'مولانا محمد صدیق')),
          address: initialData.nikkahKhawan?.address || (initialData.officiantType === 'guest' ? initialData.guestOfficiant?.masjidOrArea : (profile?.officeAddress || 'جامع مسجد، سبزہ زار، لاہور')),
          phone: initialData.nikkahKhawan?.phone || (initialData.officiantType === 'guest' ? initialData.guestOfficiant?.phone : (profile?.phone || ''))
        },
        registrar: {
          name: profile?.name || 'مولانا قاری محمد اسماعیل صدیقی',
          fatherName: profile?.fatherName || '',
          licenseNo: profile?.licenseNo || 'NK-LHR-2024/89',
          unionCouncil: profile?.unionCouncil || '',
          district: profile?.district || 'لاہور',
          officeAddress: profile?.officeAddress || '',
          phone: profile?.phone || '',
          ...(initialData.registrar || {})
        },
        columnSignatures: initialData.columnSignatures || {},
        halafnamaAccepted: initialData.halafnamaAccepted ?? true,
        vaultDocuments: {
          groomCnicFront: initialData.vaultDocuments?.groomCnicFront || initialData.groom?.cnicImageFront || null,
          groomCnicBack: initialData.vaultDocuments?.groomCnicBack || initialData.groom?.cnicImageBack || null,
          brideCnicFront: initialData.vaultDocuments?.brideCnicFront || initialData.bride?.cnicImageFront || null,
          brideCnicBack: initialData.vaultDocuments?.brideCnicBack || initialData.bride?.cnicImageBack || null,
          computerizedNikkahImg: initialData.vaultDocuments?.computerizedNikkahImg || null,
          manualNikkahImgs: initialData.vaultDocuments?.manualNikkahImgs || [],
          ...(initialData.vaultDocuments || {})
        }
      };
    }

    return {
      serialNo: '',
      folderTitle: '',
      nikkahDate: new Date().toISOString().slice(0, 10),
      hijriDate: getHijriDate(new Date().toISOString().slice(0, 10)),
      registrationDate: new Date().toISOString().slice(0, 10),
      nikkahTime: '20:30',
      location: '',
      wardVillage: '',
      unionCouncil: profile?.unionCouncil || '',
      district: profile?.district || 'لاہور',

      // کالم نمبر ۲۳: نکاح خواں کا نام اور ولدیت معہ پتہ
      officiantType: 'self',
      nikkahKhawan: {
        name: profile?.name || 'مولانا قاری محمد اسماعیل صدیقی',
        fatherName: profile?.fatherName || 'مولانا محمد صدیق',
        address: profile?.officeAddress || 'جامع مسجد، سبزہ زار، لاہور',
        phone: profile?.phone || ''
      },

      // نکاح رجسٹرار (دفتری ریکارڈ)
      registrar: {
        name: profile?.name || 'مولانا قاری محمد اسماعیل صدیقی',
        fatherName: profile?.fatherName || '',
        licenseNo: profile?.licenseNo || 'NK-LHR-2024/89',
        unionCouncil: profile?.unionCouncil || '',
        district: profile?.district || 'لاہور',
        officeAddress: profile?.officeAddress || '',
        phone: profile?.phone || ''
      },

      // قسم نکاح نامہ
      registrationType: 'computerized',

      // دولہا کے کوائف (کالم ۲، ۳، ۹، ۱۰، ۲۱، ۲۲)
      groom: {
        name: '',
        fatherName: '',
        fatherCnic: '',
        cnic: '',
        age: '',
        dob: '',
        ageFull: '',
        maritalStatus: 'کنوارا',
        phone: '',
        address: '',
        childrenCount: '',
        childrenNames: '',
        existingWives: 'نہیں',
        secondMarriagePermission: 'نہیں',
        permissionLetterNoAndDate: '',
        hasVakil: false,
        vakilName: '',
        vakilFatherName: '',
        vakilCnic: '',
        vakilPhone: '',
        vakilAddress: '',
        hasVakilWitnesses: false,
        vakilWitness1: { name: '', fatherName: '', cnic: '', address: '' },
        vakilWitness2: { name: '', fatherName: '', cnic: '', address: '' }
      },

      // دلہن کے کوائف (کالم ۴، ۵، ۵ الف، ۶، ۷، ۸)
      bride: {
        name: '',
        fatherName: '',
        fatherCnic: '',
        cnic: '',
        age: '',
        dob: '',
        ageFull: '',
        maritalStatus: 'کنواری',
        phone: '',
        address: '',
        hasChildren: false,
        childrenCount: '',
        childrenNames: '',
        // دلہن کے وکیل کا ہونا اور وکیل کے گواہوں کا ہونا لازمی ہے
        hasVakil: true,
        vakilName: '',
        vakilFatherName: '',
        vakilCnic: '',
        vakilPhone: '',
        vakilAddress: '',
        hasVakilWitnesses: true,
        vakilWitness1: { name: '', fatherName: '', cnic: '', address: '', relation: '' },
        vakilWitness2: { name: '', fatherName: '', cnic: '', address: '', relation: '' }
      },

      // کالم نمبر ۱۱: شادی کے گواہوں کے نام معہ ولدیت و سکونت (شرعی گواہان)
      witnessGroom1: {
        name: '',
        fatherName: '',
        cnic: '',
        phone: '',
        address: ''
      },
      witnessBride1: {
        name: '',
        fatherName: '',
        cnic: '',
        phone: '',
        address: ''
      },

      // کالم ۱۳ تا ۲۰: حق مہر اور شرائط
      mehr: {
        totalAmount: '',
        totalAmountWords: '',
        muajjal: '',
        muwajjal: '',
        paidAtNikkah: '',
        goldWeight: '',
        specialConditions: '',
        delegatedDivorce: 'نہیں',
        husbandRestrictions: 'کوئی نہیں',
        dowerDocs: 'رسید مہر الگ سے تیار کی گئی۔',
        existingWives: 'نہیں',
        permissionLetter: ''
      },

      // کالم ۲۵: فیس رجسٹریشن جو ادا کی گئی
      fee: {
        agreedAmount: 'حسب معمول',
        receivedAmount: ''
      },

      // وصولی و ترسیل
      delivery: {
        isDelivered: false,
        deliveredTo: '',
        deliveryDate: '',
        recipientPhone: '',
        deliveryNotes: ''
      },

      tracking: {
        isRegistered: true,
        isComputerizedReceived: false,
        isDelivered: false
      },

      // کالمز کی تصاویر اور دستخط
      columnSignatures: {},

      // حلف نامہ ختم نبوت ﷺ
      halafnamaAccepted: true,

      // والٹ دستاویزات
      vaultDocuments: {
        groomCnicFront: null,
        groomCnicBack: null,
        brideCnicFront: null,
        brideCnicBack: null,
        computerizedNikkahImg: null,
        manualNikkahImgs: []
      },

      skippedColumns: [],
      notes: ''
    };
  });

  const [activeStep, setActiveStep] = useState(1);
  const [viewMode, setViewMode] = useState('wizard'); // 'wizard' یا 'full_review'
  const [compressing, setCompressing] = useState(false);
  const [compressionInfo, setCompressionInfo] = useState('');

  // نسٹڈ ڈیٹا اپڈیٹ کرنے کا ہینڈلر
  const updateNested = (parentKey, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [parentKey]: {
        ...prev[parentKey],
        [field]: value
      }
    }));
  };

  // فیلڈ اپڈیٹ
  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  // دولہا کی تاریخ پیدائش سے عمر کا حساب
  const handleGroomDobChange = (dob) => {
    updateNested('groom', 'dob', dob);
    const detailed = calculateDetailedAge(dob, formData.nikkahDate);
    updateNested('groom', 'age', detailed.years);
    updateNested('groom', 'ageFull', detailed.text);
  };

  // دلہن کی تاریخ پیدائش سے عمر کا حساب
  const handleBrideDobChange = (dob) => {
    updateNested('bride', 'dob', dob);
    const detailed = calculateDetailedAge(dob, formData.nikkahDate);
    updateNested('bride', 'age', detailed.years);
    updateNested('bride', 'ageFull', detailed.text);
  };

  // دستخط اور مہر اپلوڈ (وائٹ بیک گراؤنڈ ہٹا کر شفاف PNG بنانا)
  const handleSignatureUpload = async (key, file) => {
    if (!file) return;
    try {
      setCompressing(true);
      setCompressionInfo('دستخط شفاف (Transparent) ہو رہے ہیں...');
      const transparentDataUrl = await compressAndMakeTransparent(file, true, 900);

      setFormData((prev) => ({
        ...prev,
        columnSignatures: {
          ...prev.columnSignatures,
          [key]: transparentDataUrl
        }
      }));
      setCompressionInfo('✓ دستخط کامیابی سے محفوظ ہو گئے!');
      setTimeout(() => setCompressionInfo(''), 2500);
    } catch (err) {
      console.error(err);
      alert('دستخط اپلوڈ کرنے میں مسئلہ پیش آیا۔');
    } finally {
      setCompressing(false);
    }
  };

  // شناختی کارڈز اپلوڈ
  const handleCnicUpload = async (docKey, file) => {
    if (!file) return;
    try {
      setCompressing(true);
      setCompressionInfo('شناختی کارڈ کمپریس ہو رہا ہے...');
      const compressed = await compressImage(file, 1200);

      setFormData((prev) => ({
        ...prev,
        vaultDocuments: {
          ...prev.vaultDocuments,
          [docKey]: compressed
        }
      }));
      setCompressionInfo('✓ شناختی کارڈ والٹ میں محفوظ ہو گیا!');
      setTimeout(() => setCompressionInfo(''), 2500);
    } catch (err) {
      console.error(err);
      alert('شناختی کارڈ اپلوڈ کرنے میں مسئلہ پیش آیا۔');
    } finally {
      setCompressing(false);
    }
  };

  // دستخط ڈیلیٹ کرنا
  const handleRemoveSignature = (key) => {
    setFormData((prev) => {
      const updated = { ...prev.columnSignatures };
      delete updated[key];
      return {
        ...prev,
        columnSignatures: updated
      };
    });
  };

  // شناختی کارڈ ڈیلیٹ کرنا
  const handleRemoveCnic = (key) => {
    setFormData((prev) => ({
      ...prev,
      vaultDocuments: {
        ...prev.vaultDocuments,
        [key]: null
      }
    }));
  };

  // تمام ۱۰ باضابطہ دستخط و مہر جات کے سلاٹس
  const SIGNATURE_SLOTS = [
    {
      key: 'groomSignatureImg',
      title: '۱۔ دستخط دولہا',
      subtitle: formData.groom?.name ? `(${formData.groom.name})` : '(دولہا خود)',
      badge: 'فریق اول'
    },
    {
      key: 'groomVakilSignatureImg',
      title: '۲۔ دستخط وکیلِ دولہا',
      subtitle: formData.groom?.hasVakil && formData.groom?.vakilName ? `(${formData.groom.vakilName})` : '(اگر مقرر ہو)',
      badge: 'وکیل دولہا'
    },
    {
      key: 'brideSignatureImg',
      title: '۳۔ دستخط دلہن',
      subtitle: formData.bride?.name ? `(${formData.bride.name})` : '(دلہن خود)',
      badge: 'فریق دوم'
    },
    {
      key: 'brideVakilSignatureImg',
      title: '۴۔ دستخط وکیلِ دلہن',
      subtitle: formData.bride?.vakilName ? `(${formData.bride.vakilName})` : '(وکیل دلہن)',
      badge: 'وکیل دلہن'
    },
    {
      key: 'shariWitness1SignatureImg',
      title: '۵۔ دستخط شادی گواہ ۱',
      subtitle: formData.witnessGroom1?.name ? `(${formData.witnessGroom1.name})` : '(شادی گواہ ۱)',
      badge: 'شادی گواہ ۱'
    },
    {
      key: 'shariWitness2SignatureImg',
      title: '۶۔ دستخط شادی گواہ ۲',
      subtitle: formData.witnessBride1?.name ? `(${formData.witnessBride1.name})` : '(شادی گواہ ۲)',
      badge: 'شادی گواہ ۲'
    },
    {
      key: 'marriageWitness1SignatureImg',
      title: '۷۔ دستخط گواہ تقررِ وکیل ۱',
      subtitle: formData.bride?.vakilWitness1?.name ? `(${formData.bride.vakilWitness1.name})` : '(گواہ تقررِ وکیل ۱)',
      badge: 'وکیل گواہ ۱'
    },
    {
      key: 'marriageWitness2SignatureImg',
      title: '۸۔ دستخط گواہ تقررِ وکیل ۲',
      subtitle: formData.bride?.vakilWitness2?.name ? `(${formData.bride.vakilWitness2.name})` : '(گواہ تقررِ وکیل ۲)',
      badge: 'وکیل گواہ ۲'
    },
    {
      key: 'nikkahKhawanSignatureImg',
      title: '۹۔ دستخط نکاح خواں',
      subtitle: formData.nikkahKhawan?.name ? `(${formData.nikkahKhawan.name})` : '(نکاح خواں)',
      badge: 'نکاح خواں'
    },
    {
      key: 'registrarSealImg',
      title: '۱۰۔ مہر و دستخط رجسٹرار',
      subtitle: formData.registrar?.name || profile?.name ? `(${formData.registrar?.name || profile?.name})` : '(نکاح رجسٹرار)',
      badge: 'مہر رجسٹرار'
    }
  ];

  // فارم سبمٹ ہینڈلر
  const handleSubmit = (e) => {
    if (e) e.preventDefault();

    if (!formData.serialNo) {
      alert('برائے مہربانی رجسٹریشن یا فارم نمبر ضرور درج کریں۔');
      setActiveStep(1);
      return;
    }

    if (!formData.groom?.name || !formData.bride?.name) {
      alert('برائے مہربانی دولہا اور دلہن کا نام ضرور درج کریں۔');
      setActiveStep(2);
      return;
    }

    // فولڈر ٹائٹل خودکار سنواریں
    const folderTitle = `${formData.serialNo} - ${formData.groom.name} و ${formData.bride.name}`;

    const groomData = {
      ...formData.groom,
      cnicImageFront: formData.vaultDocuments?.groomCnicFront || formData.groom?.cnicImageFront || null,
      cnicImageBack: formData.vaultDocuments?.groomCnicBack || formData.groom?.cnicImageBack || null
    };

    const brideData = {
      ...formData.bride,
      cnicImageFront: formData.vaultDocuments?.brideCnicFront || formData.bride?.cnicImageFront || null,
      cnicImageBack: formData.vaultDocuments?.brideCnicBack || formData.bride?.cnicImageBack || null
    };

    onSave({
      ...formData,
      groom: groomData,
      bride: brideData,
      folderTitle
    });
  };

  return (
    <div className="card">
      {/* ============================================================ */}
      {/* ہیڈر بار بمع ٹائٹل اور موڈ سوئچر                                */}
      {/* ============================================================ */}
      <div className="card-header-styled">
        <div className="card-title-with-icon">
          <FolderArchive size={26} color="var(--primary-700)" />
          <div>
            <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>
              {initialData ? `ترمیم نکاح نامہ: ${formData.serialNo}` : 'نیا نکاح نامہ اندراج (سرکاری ۲۵ خانے)'}
            </span>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              مسلم فیملی لاز مجریہ ۱۹۶۱ء فارم دوم کے مطابق منظم و مستند ڈیجیٹل اندراج
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ fontSize: '0.82rem', padding: '6px 12px' }}
            onClick={() => setViewMode(viewMode === 'wizard' ? 'full_review' : 'wizard')}
          >
            <Layers size={15} />
            <span>{viewMode === 'wizard' ? 'مکمل جائزہ موڈ' : 'مرحلہ وار موڈ'}</span>
          </button>

          <button type="button" className="btn btn-primary" onClick={handleSubmit}>
            <Save size={16} />
            <span>محفوظ کریں و پرنٹ دیکھیں</span>
          </button>

          <button type="button" className="btn-icon" onClick={onCancel} title="منسوخ کریں">
            <X size={20} />
          </button>
        </div>
      </div>

      {/* لوڈنگ و کمپریشن بینر */}
      {compressing && (
        <div style={{ background: '#ecfdf5', color: '#065f46', padding: '8px 16px', borderRadius: '6px', marginBottom: '14px', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #a7f3d0' }}>
          <Sparkles size={16} className="animate-spin" />
          <span>{compressionInfo}</span>
        </div>
      )}

      {/* پانچ مرحلہ وار اسٹیپ بار */}
      {viewMode === 'wizard' && (
        <div className="wizard-stepper" style={{ marginBottom: '20px' }}>
          {FORM_STEPS.map((step) => {
            const isActive = activeStep === step.id;
            const isPassed = activeStep > step.id;
            return (
              <div 
                key={step.id} 
                className={`step-item ${isActive ? 'active' : ''} ${isPassed ? 'completed' : ''}`}
                onClick={() => setActiveStep(step.id)}
              >
                <div 
                  className="step-bubble"
                  style={{
                    background: isActive ? 'var(--primary-700)' : (isPassed ? '#059669' : 'var(--bg-card)'),
                    color: isActive || isPassed ? '#ffffff' : 'var(--text-muted)',
                    borderColor: isActive ? 'var(--primary-700)' : (isPassed ? '#059669' : 'var(--border-color)')
                  }}
                >
                  {isPassed ? '✓' : step.id}
                </div>
                <div>
                  <div style={{ fontWeight: isActive ? 800 : 600, fontSize: '0.88rem', color: isActive ? 'var(--primary-900)' : 'var(--text-main)' }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{step.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* فارم کنٹینر */}
      <form 
        onSubmit={handleSubmit}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
          }
        }}
      >
        {/* ============================================================ */}
        {/* مرحلہ ۱: مقام، تاریخ، فیس و نکاح خواں (کالم ۱، ۲۳، ۲۴، ۲۵)   */}
        {/* ============================================================ */}
        {(viewMode === 'full_review' || activeStep === 1) && (
          <div style={{ marginBottom: '24px', background: 'var(--bg-card)', border: '1.5px solid var(--border-color)', borderRadius: '12px', padding: '18px' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ color: 'var(--primary-800)', margin: 0, fontSize: '1.1rem' }}>
                ۱۔ مقامِ انعقاد، تاریخ و رجسٹریشن کے کوائف
              </h3>
              <span className="badge badge-green">مرحلہ ۱ / ۵</span>
            </div>

            {/* سطر ۱: رجسٹریشن نمبر، یونین کونسل، وارڈ، ضلع و تحصیل (کالم ۱) */}
            <div className="form-row-4">
              <div className="form-group">
                <label className="form-label required">رجسٹریشن / فارم نمبر</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="مثال: 145/26" 
                  value={formData.serialNo}
                  onChange={(e) => updateField('serialNo', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">یونین کونسل نمبر / نام</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="یونین کونسل نمبر ۱۰۴" 
                  value={formData.unionCouncil}
                  onChange={(e) => updateField('unionCouncil', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">وارڈ / دیہہ / قصبہ (کالم ۱)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="وارڈ نمبر ۵، سبزہ زار" 
                  value={formData.wardVillage || ''}
                  onChange={(e) => updateField('wardVillage', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">تحصیل و ضلع (کالم ۱)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="ضلع و تحصیل لاہور" 
                  value={formData.district}
                  onChange={(e) => updateField('district', e.target.value)}
                />
              </div>
            </div>

            {/* سطر ۲: مقام انعقاد، تاریخ شمسی (کالم ۱۲)، تاریخ قمری، وقت */}
            <div className="form-row-4">
              <div className="form-group">
                <label className="form-label">مقامِ انعقادِ نکاح</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="قصرِ نور بینکوئٹ ہال، لاہور" 
                  value={formData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label required">کالم ۱۲: تاریخِ نکاح (شمسی)</label>
                <input 
                  type="date" 
                  className="form-input font-num" 
                  value={formData.nikkahDate}
                  onChange={(e) => {
                    const dateStr = e.target.value;
                    updateField('nikkahDate', dateStr);
                    updateField('hijriDate', getHijriDate(dateStr));
                  }}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">قمری / ہجری تاریخ</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="25 ربیع الثانی، 1448 ہجری" 
                  value={formData.hijriDate}
                  onChange={(e) => updateField('hijriDate', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">وقتِ نکاح</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="08:30 PM" 
                  value={formData.nikkahTime}
                  onChange={(e) => updateField('nikkahTime', e.target.value)}
                />
              </div>
            </div>

            {/* سطر ۳: فیس رجسٹریشن (کالم ۲۵) اور تاریخ اندراج (کالم ۲۴) */}
            <div className="form-row-3" style={{ background: 'var(--bg-card-subtle)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', marginTop: '8px' }}>
              <div className="form-group">
                <label className="form-label">کالم ۲۵: فیس رجسٹریشن جو ادا کی گئی</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="حسب معمول یا رقم مع /۔" 
                  value={formData.fee?.agreedAmount || ''}
                  onChange={(e) => updateNested('fee', 'agreedAmount', e.target.value)}
                />
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                  {['حسب معمول', 'حسب ضابطہ', '5,000/-', '10,000/-'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className="btn btn-secondary"
                      style={{ fontSize: '0.72rem', padding: '2px 6px' }}
                      onClick={() => updateNested('fee', 'agreedAmount', tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">موقع پر وصول شدہ رقم</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="وصول شدہ رقم (مثلاً 5000)" 
                  value={formData.fee?.receivedAmount || ''}
                  onChange={(e) => updateNested('fee', 'receivedAmount', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">کالم ۲۴: شادی کو درج رجسٹر کرانے کی تاریخ</label>
                <input 
                  type="date" 
                  className="form-input font-num" 
                  value={formData.registrationDate || formData.nikkahDate}
                  onChange={(e) => updateField('registrationDate', e.target.value)}
                />
              </div>
            </div>

            {/* سطر ۴: کالم نمبر ۲۳: نکاح خواں کا نام اور ولدیت معہ پتہ */}
            <div style={{ marginTop: '14px', background: 'var(--bg-card-subtle)', padding: '14px', borderRadius: '10px', border: '1.5px solid var(--primary-400)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                <strong style={{ fontSize: '0.96rem', color: 'var(--primary-900)' }}>
                  کالم نمبر ۲۳: نکاح خواں کا نام اور ولدیت معہ پتہ
                </strong>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ fontSize: '0.74rem', padding: '3px 8px' }}
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        officiantType: 'self',
                        nikkahKhawan: {
                          name: profile?.name || 'مولانا قاری محمد اسماعیل صدیقی',
                          fatherName: profile?.fatherName || 'مولانا محمد صدیق',
                          address: profile?.officeAddress || 'جامع مسجد، سبزہ زار، لاہور',
                          phone: profile?.phone || ''
                        }
                      }));
                    }}
                  >
                    خود رجسٹرار (ذاتی)
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ fontSize: '0.74rem', padding: '3px 8px' }}
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        officiantType: 'guest',
                        nikkahKhawan: {
                          name: '',
                          fatherName: '',
                          address: '',
                          phone: ''
                        }
                      }));
                    }}
                  >
                    دیگر / مہمان نکاح خواں
                  </button>
                </div>
              </div>

              <div className="form-row-4">
                <div className="form-group">
                  <label className="form-label required">نام نکاح خواں</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="مولانا قاری محمد اسماعیل صدیقی" 
                    value={formData.nikkahKhawan?.name || ''}
                    onChange={(e) => updateNested('nikkahKhawan', 'name', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">ولدیت نکاح خواں</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="مولانا محمد صدیق" 
                    value={formData.nikkahKhawan?.fatherName || ''}
                    onChange={(e) => updateNested('nikkahKhawan', 'fatherName', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">سکونت معہ پتہ / جامع مسجد</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="جامع مسجد مدینہ، سبزہ زار، لاہور" 
                    value={formData.nikkahKhawan?.address || ''}
                    onChange={(e) => updateNested('nikkahKhawan', 'address', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">رابطہ فون (صرف دفتری ریکارڈ کے لیے)</label>
                  <input 
                    type="text" 
                    className="form-input font-num" 
                    placeholder="0300-xxxxxxx" 
                    value={formData.nikkahKhawan?.phone || ''}
                    onChange={(e) => updateNested('nikkahKhawan', 'phone', formatPhone(e.target.value))}
                  />
                </div>
              </div>

              <div style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                نکاح رجسٹرار کا نام و لائسنس (دفتری ریکارڈ): <strong>{profile?.name || 'مولانا قاری محمد اسماعیل صدیقی'} (لائسنس: {profile?.licenseNo || 'NK-LHR-2024/89'})</strong>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* مرحلہ ۲: دولہا کے کوائف (کالم ۲، ۳، ۹، ۱۰، ۲۱، ۲۱ الف، ۲۱ ب، ۲۲) */}
        {/* ============================================================ */}
        {(viewMode === 'full_review' || activeStep === 2) && (
          <div style={{ marginBottom: '24px', background: 'var(--bg-card)', border: '1.5px solid var(--primary-400)', borderRadius: '12px', padding: '18px' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ color: 'var(--primary-800)', margin: 0, fontSize: '1.1rem' }}>
                ۲۔ دولہا کے کوائف
              </h3>
              <span className="badge badge-green">مرحلہ ۲ / ۵</span>
            </div>

            {/* سطر ۱: کالم ۲: دولہا اور اس کے والد کا نام معہ ان کی سکونت بالترتیب و شناختی کارڈز */}
            <div className="form-row-4">
              <div className="form-group">
                <label className="form-label required">نام دولہا (کالم ۲)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="محمد عثمان علی" 
                  value={formData.groom.name}
                  onChange={(e) => updateNested('groom', 'name', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label required">ولدیت دولہا (کالم ۲)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="چوہدری لیاقت علی" 
                  value={formData.groom.fatherName}
                  onChange={(e) => updateNested('groom', 'fatherName', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">قومی شناختی کارڈ دولہا</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="35202-xxxxxxx-x" 
                  value={formData.groom.cnic}
                  onChange={(e) => updateNested('groom', 'cnic', formatCNIC(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">قومی شناختی کارڈ والدِ دولہا</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="35202-xxxxxxx-x" 
                  value={formData.groom.fatherCnic || ''}
                  onChange={(e) => updateNested('groom', 'fatherCnic', formatCNIC(e.target.value))}
                />
              </div>
            </div>

            {/* سطر ۲: کالم ۳: عمر / تاریخ پیدائش اور سکونت دولہا */}
            <div className="form-row-4">
              <div className="form-group">
                <label className="form-label">
                  <Calendar size={14} color="var(--primary-700)" />
                  <span>تاریخِ پیدائش (کلنڈر)</span>
                </label>
                <input 
                  type="date" 
                  className="form-input font-num" 
                  value={formData.groom.dob || ''}
                  onChange={(e) => handleGroomDobChange(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label required">کالم ۳: دولہا کی عمر (سالوں میں)</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="مثال: 28" 
                  value={formData.groom.age}
                  onChange={(e) => updateNested('groom', 'age', e.target.value)}
                />
                {formData.groom.ageFull && (
                  <div style={{ fontSize: '0.74rem', color: 'var(--primary-700)', marginTop: '3px', fontWeight: 600 }}>
                    ⏱ تفصیلی عمر: {formData.groom.ageFull} (صرف دفتری ریکارڈ کے لیے محفوظ رہے گی)
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">سکونت / رہائشی پتہ دولہا (کالم ۲)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="مکان 45، سبزہ زار، لاہور" 
                  value={formData.groom.address}
                  onChange={(e) => updateNested('groom', 'address', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">رابطہ فون دولہا (صرف ریکارڈ کے لیے)</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="0300-xxxxxxx" 
                  value={formData.groom.phone}
                  onChange={(e) => updateNested('groom', 'phone', formatPhone(e.target.value))}
                />
              </div>
            </div>

            {/* سطر ۳: کالم ۲۱، ۲۱ الف، ۲۱ ب، ۲۲: ازدواجی کیفیت، بچے اور دوسری شادی */}
            <div style={{ marginTop: '10px', background: 'var(--bg-card-subtle)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div className="form-row-3">
                <div className="form-group">
                  <label className="form-label">۲۱ (الف) آیا دولہا رنڈوا ہے یا طلاق یافتہ؟</label>
                  <select 
                    className="form-select"
                    value={formData.groom.maritalStatus}
                    onChange={(e) => updateNested('groom', 'maritalStatus', e.target.value)}
                  >
                    <option value="کنوارا">کنوارا</option>
                    <option value="رنڈوا">رنڈوا</option>
                    <option value="طلاق یافتہ">طلاق یافتہ</option>
                    <option value="شادی شدہ (دوسری شادی)">شادی شدہ (دوسری شادی)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">۲۱ (ب) پہلے سے موجود بیویاں / بچے ہیں تو تعداد و نام</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="مثال: ۲ بچے (علی، حسن) یا کوئی نہیں" 
                    value={formData.groom.childrenCount ? `${formData.groom.childrenCount} بچے (${formData.groom.childrenNames || ''})` : (formData.groom.childrenNames || '')}
                    onChange={(e) => updateNested('groom', 'childrenNames', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">۲۱ و ۲۲: اجازت نامہ ثالثی کونسل نمبر و تاریخ</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="مراسلہ نمبر 124 مورخہ 10-02-2026 یا لاگو نہیں" 
                    value={formData.groom.permissionLetterNoAndDate || ''}
                    onChange={(e) => updateNested('groom', 'permissionLetterNoAndDate', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* کالم ۹ و ۱۰: وکیلِ دولہا کا بلاک (اختیاری) */}
            <div style={{ marginTop: '14px', background: 'var(--bg-card-subtle)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                <strong style={{ fontSize: '0.92rem', color: 'var(--primary-800)' }}>
                  کالم ۹ و ۱۰: اگر دولہا کی طرف سے کوئی وکیل مقرر کیا گیا تو اس کا نام معہ ولدیت و سکونت (اختیاری):
                </strong>
                <div style={{ display: 'flex', gap: '14px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '0.84rem' }}>
                    <input 
                      type="radio" 
                      name="groomVakilToggle"
                      checked={!formData.groom?.hasVakil}
                      onChange={() => updateNested('groom', 'hasVakil', false)}
                    />
                    <span style={{ fontWeight: !formData.groom?.hasVakil ? 700 : 400, color: '#15803d' }}>
                      ✓ دولہا خود حاضر مجلس ہے (وکیل کی حاجت نہیں)
                    </span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '0.84rem' }}>
                    <input 
                      type="radio" 
                      name="groomVakilToggle"
                      checked={Boolean(formData.groom?.hasVakil)}
                      onChange={() => updateNested('groom', 'hasVakil', true)}
                    />
                    <span style={{ fontWeight: formData.groom?.hasVakil ? 700 : 400 }}>
                      وکیل کے ذریعے ایجاب و قبول
                    </span>
                  </label>
                </div>
              </div>

              {formData.groom?.hasVakil && (
                <>
                  <div className="form-row-4">
                    <div className="form-group">
                      <label className="form-label required">کالم ۹: نام وکیلِ دولہا</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="طارق محمود" 
                        value={formData.groom?.vakilName || ''}
                        onChange={(e) => updateNested('groom', 'vakilName', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">ولدیت وکیل</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="عبدالرشید" 
                        value={formData.groom?.vakilFatherName || ''}
                        onChange={(e) => updateNested('groom', 'vakilFatherName', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">شناختی کارڈ وکیل</label>
                      <input 
                        type="text" 
                        className="form-input font-num" 
                        placeholder="35201-xxxxxxx-x" 
                        value={formData.groom?.vakilCnic || ''}
                        onChange={(e) => updateNested('groom', 'vakilCnic', formatCNIC(e.target.value))}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">سکونت / پتہ وکیلِ دولہا</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="سبزہ زار، لاہور" 
                        value={formData.groom?.vakilAddress || ''}
                        onChange={(e) => updateNested('groom', 'vakilAddress', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* کالم ۱۰: دولہا کے وکیل کے تقرر کے بارے میں گواہوں کے نام معہ ولدیت و سکونت */}
                  <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px dashed var(--border-color)' }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--primary-800)', marginBottom: '8px' }}>
                      کالم ۱۰: دولہا کے وکیل کے تقرر کے بارے میں گواہوں کے نام معہ ولدیت و سکونت:
                    </div>
                    <div className="form-row-2">
                      <div className="form-group">
                        <label className="form-label">(۱) گواہ اول تقرر وکیل دولہا (نام، ولدیت و سکونت)</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="محمد بلال ولد رشید احمد سکونت لاہور"
                          value={formData.groom?.vakilWitness1?.name ? `${formData.groom.vakilWitness1.name} ولد ${formData.groom.vakilWitness1.fatherName || ''} سکونت ${formData.groom.vakilWitness1.address || ''}` : ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateNested('groom', 'vakilWitness1', { ...formData.groom?.vakilWitness1, name: val });
                          }}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">(۲) گواہ دوم تقرر وکیل دولہا (نام، ولدیت و سکونت)</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="کاشف علی ولد انور علی سکونت لاہور"
                          value={formData.groom?.vakilWitness2?.name ? `${formData.groom.vakilWitness2.name} ولد ${formData.groom.vakilWitness2.fatherName || ''} سکونت ${formData.groom.vakilWitness2.address || ''}` : ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateNested('groom', 'vakilWitness2', { ...formData.groom?.vakilWitness2, name: val });
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* مرحلہ ۳: دلہن کے کوائف (کالم ۴، ۵، ۵ الف، ۶، ۷، ۸)             */}
        {/* ============================================================ */}
        {(viewMode === 'full_review' || activeStep === 3) && (
          <div style={{ marginBottom: '24px', background: 'var(--bg-card)', border: '1.5px solid var(--gold-400)', borderRadius: '12px', padding: '18px' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ color: 'var(--gold-700)', margin: 0, fontSize: '1.1rem' }}>
                ۳۔ دلہن کے کوائف
              </h3>
              <span className="badge badge-gold">مرحلہ ۳ / ۵</span>
            </div>

            {/* سطر ۱: کالم ۴: دُلہن اور اس کے والد کا نام معہ ان کی سکونت بالترتیب اور قومی شناختی کارڈ نمبر */}
            <div className="form-row-4">
              <div className="form-group">
                <label className="form-label required">نام دلہن (کالم ۴)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="فاطمہ زہرا" 
                  value={formData.bride.name}
                  onChange={(e) => updateNested('bride', 'name', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label required">والد کا نام (کالم ۴)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="میاں خادم حسین" 
                  value={formData.bride.fatherName}
                  onChange={(e) => updateNested('bride', 'fatherName', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">قومی شناختی کارڈ نمبر دلہن</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="35201-xxxxxxx-x" 
                  value={formData.bride.cnic}
                  onChange={(e) => updateNested('bride', 'cnic', formatCNIC(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">قومی شناختی کارڈ نمبر والدِ دلہن</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="35201-xxxxxxx-x" 
                  value={formData.bride.fatherCnic || ''}
                  onChange={(e) => updateNested('bride', 'fatherCnic', formatCNIC(e.target.value))}
                />
              </div>
            </div>

            {/* سطر ۲: سکونت دلہن، فون، کالم ۵ (حیثیت)، کالم ۵ الف (بچے) */}
            <div className="form-row-4">
              <div className="form-group">
                <label className="form-label">سکونت دلہن معہ پتہ (کالم ۴)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="اسلام پورہ، لاہور" 
                  value={formData.bride.address}
                  onChange={(e) => updateNested('bride', 'address', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">رابطہ فون نمبر دلہن / سرپرست (ریکارڈ کے لیے)</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="0321-xxxxxxx" 
                  value={formData.bride.phone}
                  onChange={(e) => updateNested('bride', 'phone', formatPhone(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label className="form-label required">کالم ۵: آیا دلہن کنواری ہے یا بیوہ یا مطلقہ</label>
                <select 
                  className="form-select"
                  value={formData.bride.maritalStatus}
                  onChange={(e) => updateNested('bride', 'maritalStatus', e.target.value)}
                >
                  <option value="کنواری">کنواری (باکرہ)</option>
                  <option value="بیوہ">بیوہ (ثیبہ)</option>
                  <option value="مطلقہ">مطلقہ (ثیبہ)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">۵۔ (الف) اگر بیوہ یا مطلقہ ہے تو بچوں کی تعداد اور نام</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="مثال: ۱ بچہ (احمد) یا کوئی نہیں" 
                  value={formData.bride.childrenNames || ''}
                  onChange={(e) => updateNested('bride', 'childrenNames', e.target.value)}
                />
              </div>
            </div>

            {/* سطر ۳: کالم ۶: دلہن کی عمر یا تاریخِ پیدائش */}
            <div className="form-row-2" style={{ background: 'var(--bg-card-subtle)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', marginTop: '8px' }}>
              <div className="form-group">
                <label className="form-label">
                  <Calendar size={14} color="var(--gold-700)" />
                  <span>تاریخِ پیدائش دلہن (کلنڈر)</span>
                </label>
                <input 
                  type="date" 
                  className="form-input font-num" 
                  value={formData.bride.dob || ''}
                  onChange={(e) => handleBrideDobChange(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label required">کالم ۶: دلہن کی عمر یا تاریخ پیدائش (سالوں میں)</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="مثال: 25" 
                  value={formData.bride.age}
                  onChange={(e) => updateNested('bride', 'age', e.target.value)}
                />
                {formData.bride.ageFull && (
                  <div style={{ fontSize: '0.74rem', color: 'var(--gold-700)', marginTop: '3px', fontWeight: 600 }}>
                    ⏱ تفصیلی عمر: {formData.bride.ageFull} (صرف دفتری ریکارڈ کے لیے محفوظ رہے گی)
                  </div>
                )}
              </div>
            </div>

            {/* کالم ۷: اگر دلہن کی طرف سے کوئی وکیل مقرر کیا گیا ہے تو اس کا نام معہ ولدیت و سکونت (لازمی - اختیاری کی آپشن ختم) */}
            <div style={{ marginTop: '14px', background: '#fffbeb', padding: '14px', borderRadius: '10px', border: '1.5px solid var(--gold-400)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <strong style={{ fontSize: '0.94rem', color: 'var(--gold-700)' }}>
                  کالم نمبر ۷: وکیلِ دلہن کا نام معہ ولدیت و سکونت (لازمی):
                </strong>
                <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>وکیلِ دلہن لازمی ہے</span>
              </div>

              <div className="form-row-4">
                <div className="form-group">
                  <label className="form-label required">نام وکیلِ دلہن</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="محمد ارشد" 
                    value={formData.bride?.vakilName || ''}
                    onChange={(e) => updateNested('bride', 'vakilName', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">ولدیت وکیلِ دلہن</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="میاں خادم حسین" 
                    value={formData.bride?.vakilFatherName || ''}
                    onChange={(e) => updateNested('bride', 'vakilFatherName', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">سکونت / پتہ وکیلِ دلہن</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="اسلام پورہ، لاہور" 
                    value={formData.bride?.vakilAddress || ''}
                    onChange={(e) => updateNested('bride', 'vakilAddress', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">شناختی کارڈ وکیل (دفتری ریکارڈ)</label>
                  <input 
                    type="text" 
                    className="form-input font-num" 
                    placeholder="35201-xxxxxxx-x" 
                    value={formData.bride?.vakilCnic || ''}
                    onChange={(e) => updateNested('bride', 'vakilCnic', formatCNIC(e.target.value))}
                  />
                </div>
              </div>

              {/* کالم ۸: دُلہن کے وکیل کے تقرر کے بارے میں گواہوں کے نام معہ ولدیت و سکونت اور ان کی دُلہن کے ساتھ رشتہ داری (لازمی) */}
              <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px dashed #d97706' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--gold-700)' }}>
                    کالم نمبر ۸: دُلہن کے وکیل کے تقرر کے بارے میں گواہوں کے نام معہ ولدیت و سکونت اور ان کی دُلہن کے ساتھ رشتہ داری (۲ گواہ لازمی):
                  </strong>
                  <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>۲ گواہان لازمی</span>
                </div>

                {/* گواہ ۱ برائے تقرر وکیل دلہن */}
                <div style={{ background: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid #fde68a', marginBottom: '8px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#92400e', marginBottom: '4px' }}>
                    (۱) گواہ اول تقررِ وکیلِ دلہن:
                  </div>
                  <div className="form-row-4">
                    <div className="form-group">
                      <label className="form-label required" style={{ fontSize: '0.78rem' }}>نام گواہ اول</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="سید زوار شاہ"
                        value={formData.bride?.vakilWitness1?.name || ''}
                        onChange={(e) => {
                          const w = { ...(formData.bride?.vakilWitness1 || {}), name: e.target.value };
                          updateNested('bride', 'vakilWitness1', w);
                        }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label required" style={{ fontSize: '0.78rem' }}>ولدیت</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="سید علی شاہ"
                        value={formData.bride?.vakilWitness1?.fatherName || ''}
                        onChange={(e) => {
                          const w = { ...(formData.bride?.vakilWitness1 || {}), fatherName: e.target.value };
                          updateNested('bride', 'vakilWitness1', w);
                        }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label required" style={{ fontSize: '0.78rem' }}>سکونت / پتہ</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="لاہور"
                        value={formData.bride?.vakilWitness1?.address || ''}
                        onChange={(e) => {
                          const w = { ...(formData.bride?.vakilWitness1 || {}), address: e.target.value };
                          updateNested('bride', 'vakilWitness1', w);
                        }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label required" style={{ fontSize: '0.78rem' }}>دلہن کے ساتھ رشتہ داری</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="ماموں / چچا / بھائی"
                        value={formData.bride?.vakilWitness1?.relation || ''}
                        onChange={(e) => {
                          const w = { ...(formData.bride?.vakilWitness1 || {}), relation: e.target.value };
                          updateNested('bride', 'vakilWitness1', w);
                        }}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* گواہ ۲ برائے تقرر وکیل دلہن */}
                <div style={{ background: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid #fde68a' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#92400e', marginBottom: '4px' }}>
                    (۲) گواہ دوم تقررِ وکیلِ دلہن:
                  </div>
                  <div className="form-row-4">
                    <div className="form-group">
                      <label className="form-label required" style={{ fontSize: '0.78rem' }}>نام گواہ دوم</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="کامران یوسف"
                        value={formData.bride?.vakilWitness2?.name || ''}
                        onChange={(e) => {
                          const w = { ...(formData.bride?.vakilWitness2 || {}), name: e.target.value };
                          updateNested('bride', 'vakilWitness2', w);
                        }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label required" style={{ fontSize: '0.78rem' }}>ولدیت</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="محمد یوسف"
                        value={formData.bride?.vakilWitness2?.fatherName || ''}
                        onChange={(e) => {
                          const w = { ...(formData.bride?.vakilWitness2 || {}), fatherName: e.target.value };
                          updateNested('bride', 'vakilWitness2', w);
                        }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label required" style={{ fontSize: '0.78rem' }}>سکونت / پتہ</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="لاہور"
                        value={formData.bride?.vakilWitness2?.address || ''}
                        onChange={(e) => {
                          const w = { ...(formData.bride?.vakilWitness2 || {}), address: e.target.value };
                          updateNested('bride', 'vakilWitness2', w);
                        }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label required" style={{ fontSize: '0.78rem' }}>دلہن کے ساتھ رشتہ داری</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="خالو / پھوپھا / کزن"
                        value={formData.bride?.vakilWitness2?.relation || ''}
                        onChange={(e) => {
                          const w = { ...(formData.bride?.vakilWitness2 || {}), relation: e.target.value };
                          updateNested('bride', 'vakilWitness2', w);
                        }}
                        required
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* مرحلہ ۴: شادی کے گواہان (کالم ۱۱) و حق مہر و شرائط (کالم ۱۳ تا ۲۰) */}
        {/* ============================================================ */}
        {(viewMode === 'full_review' || activeStep === 4) && (
          <div style={{ marginBottom: '24px', background: 'var(--bg-card)', border: '1.5px solid var(--border-color)', borderRadius: '12px', padding: '18px' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ color: 'var(--primary-800)', margin: 0, fontSize: '1.1rem' }}>
                ۴۔ شادی کے گواہان، حق مہر و شرائطِ عقد
              </h3>
              <span className="badge badge-green">مرحلہ ۴ / ۵</span>
            </div>

            {/* کالم نمبر ۱۱: شادی کے گواہوں کے نام معہ ولدیت و سکونت */}
            <div style={{ marginBottom: '20px', background: 'var(--bg-card-subtle)', padding: '16px', borderRadius: '10px', border: '1.5px solid var(--primary-300)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--primary-900)', fontSize: '1.02rem', fontWeight: 800 }}>
                    کالم نمبر ۱۱: شادی کے گواہوں کے نام معہ ولدیت و سکونت:
                  </h4>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    💡 نوٹ: شناختی کارڈ اور رابطہ فون نمبر دفتری ریکارڈ کے لیے محفوظ رہیں گے اور دستخط کالم ۲۵ میں لیے جائیں گے، جبکہ اصل فارم پر صرف نام، ولدیت اور سکونت ظاہر ہوگی۔
                  </div>
                </div>
                <span className="badge badge-green">۲ شادی گواہ لازمی</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                {/* شادی گواہ اول */}
                <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--primary-800)', marginBottom: '8px' }}>
                    (۱) شادی کا گواہ اول:
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label required">نام گواہ اول</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="عبدالرحمٰن بٹ" 
                        value={formData.witnessGroom1?.name || ''}
                        onChange={(e) => updateNested('witnessGroom1', 'name', e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label required">ولدیت گواہ اول</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="محمد اسلم بٹ" 
                        value={formData.witnessGroom1?.fatherName || ''}
                        onChange={(e) => updateNested('witnessGroom1', 'fatherName', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">شناختی کارڈ (دفتری ریکارڈ)</label>
                      <input 
                        type="text" 
                        className="form-input font-num" 
                        placeholder="35202-xxxxxxx-x" 
                        value={formData.witnessGroom1?.cnic || ''}
                        onChange={(e) => updateNested('witnessGroom1', 'cnic', formatCNIC(e.target.value))}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">رابطہ فون نمبر (دفتری ریکارڈ)</label>
                      <input 
                        type="text" 
                        className="form-input font-num" 
                        placeholder="0300-xxxxxxx" 
                        value={formData.witnessGroom1?.phone || ''}
                        onChange={(e) => updateNested('witnessGroom1', 'phone', formatPhone(e.target.value))}
                      />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label required">سکونت و پتہ گواہ اول</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="ماڈل ٹاؤن، لاہور" 
                      value={formData.witnessGroom1?.address || ''}
                      onChange={(e) => updateNested('witnessGroom1', 'address', e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* شادی گواہ دوم */}
                <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--primary-800)', marginBottom: '8px' }}>
                    (۲) شادی کا گواہ دوم:
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label required">نام گواہ دوم</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="سید زوار شاہ" 
                        value={formData.witnessBride1?.name || ''}
                        onChange={(e) => updateNested('witnessBride1', 'name', e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label required">ولدیت گواہ دوم</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="سید علی شاہ" 
                        value={formData.witnessBride1?.fatherName || ''}
                        onChange={(e) => updateNested('witnessBride1', 'fatherName', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">شناختی کارڈ (دفتری ریکارڈ)</label>
                      <input 
                        type="text" 
                        className="form-input font-num" 
                        placeholder="35202-xxxxxxx-x" 
                        value={formData.witnessBride1?.cnic || ''}
                        onChange={(e) => updateNested('witnessBride1', 'cnic', formatCNIC(e.target.value))}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">رابطہ فون نمبر (دفتری ریکارڈ)</label>
                      <input 
                        type="text" 
                        className="form-input font-num" 
                        placeholder="0300-xxxxxxx" 
                        value={formData.witnessBride1?.phone || ''}
                        onChange={(e) => updateNested('witnessBride1', 'phone', formatPhone(e.target.value))}
                      />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label required">سکونت و پتہ گواہ دوم</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="مسلم ٹاؤن، لاہور" 
                      value={formData.witnessBride1?.address || ''}
                      onChange={(e) => updateNested('witnessBride1', 'address', e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* کالم ۱۳ تا ۲۰: حق مہر، طلائی زیورات و شرائط */}
            <div style={{ fontWeight: 800, fontSize: '0.94rem', color: 'var(--primary-900)', marginBottom: '10px' }}>
              حق مہر و شرائطِ عقد (کالم ۱۳ تا ۲۰):
            </div>

            {/* سطر ۱: کالم ۱۳ (رقم مہر)، لفظوں میں، کالم ۱۶ (جائیداد/سونا) */}
            <div className="form-row-3">
              <div className="form-group">
                <label className="form-label required">کالم ۱۳: مہر کی رقم</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="500,000/- یا رقم" 
                  value={formData.mehr?.totalAmount || ''}
                  onChange={(e) => updateNested('mehr', 'totalAmount', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">مہر کی رقم لفظوں میں</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="پانچ لاکھ روپے فقط" 
                  value={formData.mehr?.totalAmountWords || ''}
                  onChange={(e) => updateNested('mehr', 'totalAmountWords', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">کالم ۱۶: مہر کے عوض جائیداد / طلائی زیورات کی صراحت و قیمت</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="کوئی جائیداد نہیں یا ۵ تولہ زیورات مالیتی..." 
                  value={formData.mehr?.goldWeight || ''}
                  onChange={(e) => updateNested('mehr', 'goldWeight', e.target.value)}
                />
              </div>
            </div>

            {/* سطر ۲: کالم ۱۴ (معجل و غیر معجل)، کالم ۱۵ (موقع پر ادائیگی) */}
            <div className="form-row-3" style={{ marginTop: '12px', background: 'var(--bg-card-subtle)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div className="form-group">
                <label className="form-label">کالم ۱۴: مہر کی کتنی رقم معجل ہے</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="کل معجل یا 200,000/-" 
                  value={formData.mehr?.muajjal || ''}
                  onChange={(e) => updateNested('mehr', 'muajjal', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">کالم ۱۴: کتنی غیر معجل (مؤجل) ہے</label>
                <input 
                  type="text" 
                  className="form-input font-num" 
                  placeholder="کل غیر معجل یا 300,000/-" 
                  value={formData.mehr?.muwajjal || ''}
                  onChange={(e) => updateNested('mehr', 'muwajjal', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">کالم ۱۵: آیا مہر کا کچھ حصہ موقع پر ادا کیا گیا، کس قدر</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="موقع پر ادا شدہ یا کل معجل ادا شدہ" 
                  value={formData.mehr?.paidAtNikkah || ''}
                  onChange={(e) => updateNested('mehr', 'paidAtNikkah', e.target.value)}
                />
              </div>
            </div>

            {/* سطر ۳: کالم ۱۷ (خاص شرائط)، کالم ۲۰ (دستاویزات مہر و نان نفقہ) */}
            <div className="form-row-2" style={{ marginTop: '12px' }}>
              <div className="form-group">
                <label className="form-label">کالم ۱۷: خاص شرائط اگر کوئی ہوں</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="نان نفقہ اور رہائش کا بندوبست یا کوئی خاص شرط نہیں" 
                  value={formData.mehr?.specialConditions || ''}
                  onChange={(e) => updateNested('mehr', 'specialConditions', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">کالم ۲۰: آیا شادی پر مہر و نفقہ کی دستاویز تیار کی گئی ہے، مختصر مندرجات</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="رسید مہر الگ سے تیار کی گئی۔" 
                  value={formData.mehr?.dowerDocs || ''}
                  onChange={(e) => updateNested('mehr', 'dowerDocs', e.target.value)}
                />
              </div>
            </div>

            {/* سطر ۴: کالم ۱۸ (حق طلاق تفویض) و کالم ۱۹ (شوہر کے حق طلاق پر پابندی) */}
            <div className="form-row-2" style={{ marginTop: '12px' }}>
              <div className="form-group">
                <label className="form-label">کالم ۱۸: آیا شوہر نے طلاق کا حق بیوی کو تفویض کر دیا ہے اگر کر دیا ہے تو کونسی شرائط پر؟</label>
                <select 
                  className="form-select"
                  value={formData.mehr?.delegatedDivorce}
                  onChange={(e) => updateNested('mehr', 'delegatedDivorce', e.target.value)}
                >
                  <option value="نہیں">نہیں</option>
                  <option value="ہاں (تفویض کیا گیا)">ہاں (تفویض کیا گیا)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">کالم ۱۹: آیا شوہر کے طلاق کے حق پر کسی قسم کی پابندی لگائی گئی ہے ؟</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="کوئی پابندی نہیں لگائی گئی" 
                  value={formData.mehr?.husbandRestrictions || ''}
                  onChange={(e) => updateNested('mehr', 'husbandRestrictions', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* مرحلہ ۵: دستخط، مہرات، شناختی کارڈز والٹ و حلف نامہ ختم نبوت ﷺ */}
        {/* ============================================================ */}
        {(viewMode === 'full_review' || activeStep === 5) && (
          <div style={{ marginBottom: '24px', background: 'var(--bg-card)', border: '2px solid var(--primary-600)', borderRadius: '12px', padding: '18px' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ color: 'var(--primary-800)', margin: 0, fontSize: '1.15rem' }}>
                  ۵۔ دستخط و مہر جات، والٹ اور حلف نامہ برائے عقیدہ ختم نبوت ﷺ
                </h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  💡 تمام دستخط شفاف (Transparent PNG) محفوظ ہوتے ہیں تاکہ پرنٹ پر الفاظ یا لکیروں کے اوپر بھی صاف نظر آئیں۔
                </div>
              </div>
              <span className="badge badge-green">مرحلہ ۵ / ۵ (حتمی)</span>
            </div>

            {/* بخش ۱: شناختی کارڈز سکیننگ (دولہا و دلہن) */}
            <div style={{ marginBottom: '20px', background: 'var(--bg-card-subtle)', padding: '14px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 800, fontSize: '0.94rem', color: 'var(--primary-900)', marginBottom: '10px' }}>
                الف: شناختی کارڈز والٹ (CNIC Front & Back):
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                {/* دولہا فرنٹ */}
                <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '10px', background: 'var(--bg-card)', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-800)', marginBottom: '6px' }}>
                    دولہا شناختی کارڈ (فرنٹ)
                  </div>
                  {formData.vaultDocuments?.groomCnicFront ? (
                    <div>
                      <img src={formData.vaultDocuments.groomCnicFront} alt="Groom CNIC Front" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '4px', marginBottom: '6px' }} />
                      <button type="button" className="btn btn-danger" style={{ padding: '2px 8px', fontSize: '0.72rem' }} onClick={() => handleRemoveCnic('groomCnicFront')}>
                        <Trash2 size={12} /> ہٹائیں
                      </button>
                    </div>
                  ) : (
                    <label className="btn btn-secondary" style={{ width: '100%', cursor: 'pointer', fontSize: '0.8rem' }}>
                      <Camera size={14} /> اپلوڈ فرنٹ
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleCnicUpload('groomCnicFront', e.target.files?.[0])} />
                    </label>
                  )}
                </div>

                {/* دولہا بیک */}
                <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '10px', background: 'var(--bg-card)', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-800)', marginBottom: '6px' }}>
                    دولہا شناختی کارڈ (بیک)
                  </div>
                  {formData.vaultDocuments?.groomCnicBack ? (
                    <div>
                      <img src={formData.vaultDocuments.groomCnicBack} alt="Groom CNIC Back" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '4px', marginBottom: '6px' }} />
                      <button type="button" className="btn btn-danger" style={{ padding: '2px 8px', fontSize: '0.72rem' }} onClick={() => handleRemoveCnic('groomCnicBack')}>
                        <Trash2 size={12} /> ہٹائیں
                      </button>
                    </div>
                  ) : (
                    <label className="btn btn-secondary" style={{ width: '100%', cursor: 'pointer', fontSize: '0.8rem' }}>
                      <Camera size={14} /> اپلوڈ بیک
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleCnicUpload('groomCnicBack', e.target.files?.[0])} />
                    </label>
                  )}
                </div>

                {/* دلہن فرنٹ */}
                <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '10px', background: 'var(--bg-card)', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gold-700)', marginBottom: '6px' }}>
                    دلہن شناختی کارڈ (فرنٹ)
                  </div>
                  {formData.vaultDocuments?.brideCnicFront ? (
                    <div>
                      <img src={formData.vaultDocuments.brideCnicFront} alt="Bride CNIC Front" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '4px', marginBottom: '6px' }} />
                      <button type="button" className="btn btn-danger" style={{ padding: '2px 8px', fontSize: '0.72rem' }} onClick={() => handleRemoveCnic('brideCnicFront')}>
                        <Trash2 size={12} /> ہٹائیں
                      </button>
                    </div>
                  ) : (
                    <label className="btn btn-secondary" style={{ width: '100%', cursor: 'pointer', fontSize: '0.8rem' }}>
                      <Camera size={14} /> اپلوڈ فرنٹ
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleCnicUpload('brideCnicFront', e.target.files?.[0])} />
                    </label>
                  )}
                </div>

                {/* دلہن بیک */}
                <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '10px', background: 'var(--bg-card)', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gold-700)', marginBottom: '6px' }}>
                    دلہن شناختی کارڈ (بیک)
                  </div>
                  {formData.vaultDocuments?.brideCnicBack ? (
                    <div>
                      <img src={formData.vaultDocuments.brideCnicBack} alt="Bride CNIC Back" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '4px', marginBottom: '6px' }} />
                      <button type="button" className="btn btn-danger" style={{ padding: '2px 8px', fontSize: '0.72rem' }} onClick={() => handleRemoveCnic('brideCnicBack')}>
                        <Trash2 size={12} /> ہٹائیں
                      </button>
                    </div>
                  ) : (
                    <label className="btn btn-secondary" style={{ width: '100%', cursor: 'pointer', fontSize: '0.8rem' }}>
                      <Camera size={14} /> اپلوڈ بیک
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleCnicUpload('brideCnicBack', e.target.files?.[0])} />
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* بخش ۲: تمام ۱۰ باضابطہ دستخط و مہر جات */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontWeight: 800, fontSize: '0.94rem', color: 'var(--primary-900)', marginBottom: '10px' }}>
                ب: دستخط، انگوٹھا جات و مہر رجسٹرار (کل ۱۰ خانے):
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                {SIGNATURE_SLOTS.map((slot) => {
                  const img = formData.columnSignatures?.[slot.key];
                  return (
                    <div 
                      key={slot.key}
                      style={{
                        border: '1.5px dashed var(--border-color)',
                        borderRadius: '10px',
                        padding: '12px',
                        background: 'var(--bg-card)',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        minHeight: '135px'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <strong style={{ fontSize: '0.82rem', color: 'var(--primary-800)' }}>{slot.title}</strong>
                          <span className="badge badge-green" style={{ fontSize: '0.68rem' }}>{slot.badge}</span>
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{slot.subtitle}</div>
                      </div>

                      {img ? (
                        <div style={{ margin: '8px 0', background: 'rgba(0,0,0,0.02)', padding: '6px', borderRadius: '6px' }}>
                          <img 
                            src={img} 
                            alt={slot.title} 
                            style={{ maxHeight: '45px', maxWidth: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} 
                          />
                          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '6px' }}>
                            <button 
                              type="button" 
                              className="btn btn-danger" 
                              style={{ padding: '2px 8px', fontSize: '0.7rem' }}
                              onClick={() => handleRemoveSignature(slot.key)}
                            >
                              <Trash2 size={12} /> ہٹائیں
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div style={{ margin: '10px 0' }}>
                          <label className="btn btn-secondary" style={{ fontSize: '0.78rem', padding: '6px 10px', cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                            <Camera size={14} />
                            <span>اپلوڈ دستخط / مہر</span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              style={{ display: 'none' }} 
                              onChange={(e) => handleSignatureUpload(slot.key, e.target.files?.[0])}
                            />
                          </label>
                        </div>
                      )}

                      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                        {img ? '✓ شفاف پس منظر محفوظ' : '(خالی چھوڑنے پر پرنٹ بعد دستی دستخط)'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* بخش ۳: باضابطہ حلف نامہ برائے عقیدہ ختم نبوت ﷺ */}
            <div style={{ background: '#fffbeb', border: '1.5px solid #f59e0b', borderRadius: '10px', padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <ShieldCheck size={20} color="#b45309" />
                <h4 style={{ margin: 0, color: '#92400e', fontSize: '1.05rem', fontWeight: 900 }}>
                  حلف نامہ برائے عقیدہ ختم نبوت ﷺ (فارم دوم)
                </h4>
              </div>

              <div style={{ background: '#ffffff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #fde68a', fontSize: '0.88rem', lineHeight: '1.9', color: '#1f2937', textAlign: 'justify', fontWeight: 600 }}>
                ”میں مسلمان ہوں اور نبی حضرت محمد ﷺ کے آخری، حتمی اور غیر مشروط خاتم النبیین ہونے پر ایمان رکھتا/رکھتی ہوں۔ میں ایسے کسی بھی شخص کو نہیں مانتا/مانتی ہوں جو محمد ﷺ کے بعد لفظ ”نبی“ کی کسی بھی تشریح یا کسی بھی ممکنہ حوالے سے نبی ہونے کا دعویٰ کرے، یا نبوت کے ایسے مدعی کو نبی یا مذہبی مصلح یا مسلمان ہی نہیں مانتا/مانتی ہوں۔ میں مرزا غلام احمد قادیانی کو جھوٹا نبی سمجھتا/سمجھتی ہوں اور اس کے لاہوری یا قادیانی گروپ سے تعلق رکھنے والے پیروکاروں کو غیر مسلم سمجھتا/سمجھتی ہوں۔“
              </div>

              <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.86rem', fontWeight: 700, color: '#92400e' }}>
                  <input 
                    type="checkbox" 
                    checked={Boolean(formData.halafnamaAccepted)} 
                    onChange={(e) => updateField('halafnamaAccepted', e.target.checked)}
                  />
                  <span>✓ فریقین (دولہا، دلہن، نکاح خواں) اس حلف نامے کا مکمل اقرار و تصدیق کرتے ہیں اور اس پر ایمان رکھتے ہیں۔</span>
                </label>
              </div>
            </div>

          </div>
        )}

        {/* نیویگیشن بٹنز (Previous, Next, Save) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', padding: '14px', background: 'var(--bg-card)', borderRadius: '10px', border: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            {viewMode === 'wizard' && activeStep > 1 && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setActiveStep(activeStep - 1)}
              >
                <ArrowRight size={16} />
                <span>پچھلا مرحلہ ({FORM_STEPS[activeStep - 2]?.title})</span>
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            {viewMode === 'wizard' && activeStep < 5 && (
              <button 
                type="button" 
                className="btn btn-primary"
                onClick={() => setActiveStep(activeStep + 1)}
              >
                <span>اگلا مرحلہ ({FORM_STEPS[activeStep]?.title})</span>
                <ArrowLeft size={16} />
              </button>
            )}

            <button type="submit" className="btn btn-primary">
              <Save size={18} />
              <span>نکاح نامہ محفوظ کریں و ۴ پرت دیکھیں</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
