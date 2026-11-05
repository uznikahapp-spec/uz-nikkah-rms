import React, { useState } from 'react';
import { 
  Printer, 
  X, 
  Layers, 
  FileText, 
  Maximize2, 
  Eye, 
  ShieldCheck, 
  FileCheck2,
  Sparkles
} from 'lucide-react';
import { formatPKDate, getHijriDate } from '../utils/dateUtils';

// چاروں سرکاری باضابطہ پرتیں
const COPIES = [
  { id: 'copy1', label: 'اصل', subLabel: 'برائے یونین کونسل / دلہن' },
  { id: 'copy2', label: 'پرتِ دوم', subLabel: 'برائے دولہا' },
  { id: 'copy3', label: 'پرتِ سوم', subLabel: 'برائے دلہن' },
  { id: 'copy4', label: 'پرتِ چہارم', subLabel: 'برائے نکاح رجسٹرار' },
];

/**
 * نادرا شناختی کارڈ کے ۱۳ خانوں کا باضابطہ گرڈ [۵]-[۷]-[۱]
 */
function CnicGrid({ cnic = '', isBlank = false }) {
  const digits = isBlank ? [] : String(cnic || '').replace(/\D/g, '').split('');
  return (
    <div className="cnic-grid-strip" dir="ltr" title={cnic || 'قومی شناختی کارڈ نمبر'}>
      {/* ۵ خانے */}
      <div className="cnic-group">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={`c1-${i}`} className="cnic-cell">{digits[i] || ''}</span>
        ))}
      </div>
      <span className="cnic-sep">-</span>
      {/* ۷ خانے */}
      <div className="cnic-group">
        {[5, 6, 7, 8, 9, 10, 11].map((i) => (
          <span key={`c2-${i}`} className="cnic-cell">{digits[i] || ''}</span>
        ))}
      </div>
      <span className="cnic-sep">-</span>
      {/* ۱ خانہ */}
      <div className="cnic-group">
        <span className="cnic-cell">{digits[12] || ''}</span>
      </div>
    </div>
  );
}

/**
 * روایتی بائیں رخ والی سمارٹ اردو بریکٹ {
 * جو سوالیہ متن کے تمام خطوط کو بائیں طرف پرنٹ شدہ جواب کے ساتھ مربوط کرتی ہے
 */
function UrduBrace({ height = '100%' }) {
  return (
    <svg 
      viewBox="0 0 16 100" 
      preserveAspectRatio="none" 
      className="urdu-brace-svg"
      style={{ height, width: '13px', minWidth: '13px', flexShrink: 0, margin: '0 3px' }}
      aria-hidden="true"
    >
      <path 
        d="M 14,3 Q 6,9 6,24 L 6,43 Q 6,50 1,50 Q 6,50 6,57 L 6,76 Q 6,91 14,97" 
        fill="none" 
        stroke="#111" 
        strokeWidth="1.6" 
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * واٹر مارک برائے حکومت پنجاب / پاکستان
 */
function OfficialWatermark({ show = true }) {
  if (!show) return null;
  return (
    <div className="nikkah-watermark-bg" aria-hidden="true">
      <svg viewBox="0 0 400 400" width="310" height="310">
        <circle cx="200" cy="200" r="185" fill="none" stroke="#000" strokeWidth="2.5" opacity="0.06" />
        <circle cx="200" cy="200" r="176" fill="none" stroke="#000" strokeWidth="1.2" strokeDasharray="5 3" opacity="0.06" />
        {/* ہلال و ستارہ */}
        <path d="M 230,120 A 70,70 0 1 1 180,240 A 60,60 0 1 0 230,120 Z" fill="#000" opacity="0.05" />
        <polygon points="175,150 181,168 199,168 184,179 190,197 175,186 160,197 166,179 151,168 169,168" fill="#000" opacity="0.06" />
        {/* دریا و فصل کی لہریں */}
        <path d="M 90,240 Q 200,210 310,240 M 100,260 Q 200,230 300,260 M 115,280 Q 200,250 285,280" fill="none" stroke="#000" strokeWidth="2" opacity="0.05" />
        <text x="200" y="335" textAnchor="middle" fontSize="24" fontFamily="'Jameel Noori Nastaleeq', serif" fill="#000" opacity="0.08">حکومت پنجاب</text>
      </svg>
    </div>
  );
}

export default function PrintCertificateModal({ record, onClose, profile }) {
  if (!record) return null;

  // اسٹیٹس
  const [selectedCopy, setSelectedCopy] = useState('all');
  const [paperSize, setPaperSize] = useState('a3_landscape'); // 'a3_landscape' | 'legal_portrait' | 'a4_portrait'
  const [isBlankMode, setIsBlankMode] = useState(false);
  const [showWatermark, setShowWatermark] = useState(true);

  const handlePrint = () => window.print();

  const groom = record.groom || {};
  const bride = record.bride || {};
  const mehr = record.mehr || {};
  const fee = record.fee || {};
  const signs = record.columnSignatures || {};
  const hijriStr = record.hijriDate || getHijriDate(record.nikkahDate);

  // ویلیو معاون
  const val = (v, fallback = '') => {
    if (isBlankMode) return '';
    if (v === undefined || v === null || String(v).trim() === '') return fallback;
    return String(v).trim();
  };

  const formatMoney = (v) => {
    if (isBlankMode || !v) return '';
    const s = String(v).trim();
    if (/^\d+$/.test(s)) return `${Number(s).toLocaleString()} روپے`;
    return s;
  };

  // نکاح خواں کا مکمل تعارفی متن
  const getNikkahKhawanLine = () => {
    if (isBlankMode) return '';
    if (record.nikkahKhawan?.name) {
      let p = record.nikkahKhawan.name;
      if (record.nikkahKhawan.fatherName) p += ` ولد ${record.nikkahKhawan.fatherName}`;
      if (record.nikkahKhawan.address) p += ` سکونت: ${record.nikkahKhawan.address}`;
      return p;
    }
    if (record.officiantType === 'guest' && record.guestOfficiant?.name) {
      let p = record.guestOfficiant.name;
      if (record.guestOfficiant.fatherName) p += ` ولد ${record.guestOfficiant.fatherName}`;
      if (record.guestOfficiant.masjidOrArea) p += ` سکونت: ${record.guestOfficiant.masjidOrArea}`;
      return p;
    }
    const name = profile?.name || 'مولانا قاری محمد اسماعیل صدیقی';
    const father = profile?.fatherName ? ` ولد ${profile.fatherName}` : '';
    const addr = profile?.officeAddress || 'جامع مسجد، سبزہ زار، لاہور';
    return `${name}${father} سکونت: ${addr}`;
  };

  // ——————————————————————————————————————————————————————————
  // صفحہ اول (دایاں صفحہ: کالم ۱ تا ۱۶)
  // ——————————————————————————————————————————————————————————
  const renderPage1 = (copyItem) => (
    <div className="nikkah-single-page nikkah-page-right">
      <OfficialWatermark show={showWatermark} />
      
      {/* بیرونی ڈبل بارڈر */}
      <div className="nikkah-border-outer">
        <div className="nikkah-border-inner">

          {/* ——— ۱۔ سرکاری ہیڈر بلاک ——— */}
          <div className="nikkah-header-block">
            {/* دفعات کا باضابطہ حوالہ */}
            <div className="nikkah-rules-subtext">
              مسلم خاندانی قوانین کے آرڈیننس مجریہ ۱۹۶۱ء (بشمول ترمیم ۱۹۷۱ء) کے تحت وضع کئے ہوئے قواعد کے قاعدہ نمبر ۸ اور نمبر ۱۰ کے تحت مجوزہ فارم
            </div>

            {/* مرکزی عنوان اور سیریل / رجسٹریشن */}
            <div className="nikkah-header-main-row">
              <div className="nikkah-hdr-right-meta">
                <div>سیریل نمبر: <span className="font-num-bold">{val(record.serialNo, '______')}</span></div>
                <div>رجسٹر نمبر: <span className="font-num-bold">{val(record.bookNo || record.registerNo, '______')}</span></div>
              </div>

              <div className="nikkah-hdr-center-title">
                <div className="form-num-tag">(فارم نمبر ۲)</div>
                <div className="rules-tag">(دیکھئے قواعد ۸ و ۱۰)</div>
                <h1 className="nikkah-title-urdu">نِکاح نامہ</h1>
                <div className="nikkah-thana-line">
                  تحصیل / تھانہ: <strong>{val(record.tehsilPoliceStation || profile?.tehsil || profile?.district, '____________')}</strong>
                </div>
              </div>

              <div className="nikkah-hdr-left-page">
                <span className="nikkah-reg-page-num">{val(record.pageNo, '۳۲')}</span>
              </div>
            </div>
          </div>

          {/* ——— ۲۔ کالم ۱: مقام و یونین کونسل ——— */}
          <div className="nikkah-col1-bar">
            <div className="col1-line1">
              ۱۔ وارڈ / موضع: <strong className="fill-val">{val(record.wardVillage, '__________________')}</strong>
              &nbsp;&nbsp;&nbsp;&nbsp;
              ٹاؤن / یونین: <strong className="fill-val">{val(record.unionCouncil || record.townUnion, '__________________')}</strong>
            </div>
            <div className="col1-line2">
              اور ضلع: <strong className="fill-val">{val(record.district, 'لاہور')}</strong> جس میں شادی وقوع پذیر ہوئی
            </div>
          </div>

          {/* ——— ۳۔ کالم ۲: دولہا اور والد کا نام، سکونت اور CNIC ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۲۔ دولہا اور اس کے والد کا نام مع ان کی<br />
              سکونت بالترتیب<br />
              قومی شناختی کارڈ نمبر
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {val(groom.name) ? (
                  <><strong>{groom.name}</strong> ولد <strong>{val(groom.fatherName, '—')}</strong> سکونت: {val(groom.address, '—')}</>
                ) : <span className="blank-fill-line" />}
              </div>
              <div className="nikkah-cnic-row">
                <span className="cnic-label-inline">قومی شناختی کارڈ دولہا:</span>
                <CnicGrid cnic={groom.cnic} isBlank={isBlankMode} />
              </div>
              <div className="nikkah-cnic-row">
                <span className="cnic-label-inline">قومی شناختی کارڈ والد:</span>
                <CnicGrid cnic={groom.fatherCnic} isBlank={isBlankMode} />
              </div>
            </div>
          </div>

          {/* ——— ۴۔ کالم ۳: عمر دولہا ——— */}
          <div className="nikkah-single-line-row">
            <span className="single-q">۳۔ دولہا کی عمر یا تاریخ پیدائش</span>
            <span className="single-ans">
              {val(groom.age) ? (
                <><strong>{groom.age} سال</strong> {groom.dob ? `(تاریخ پیدائش: ${formatPKDate(groom.dob)})` : ''}</>
              ) : ''}
            </span>
          </div>

          {/* ——— ۵۔ کالم ۴: دلہن اور والد کا نام، سکونت اور CNIC ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۴۔ دُلہن اور اس کے والد کا نام مع ان کی<br />
              سکونت بالترتیب<br />
              قومی شناختی کارڈ نمبر
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {val(bride.name) ? (
                  <><strong>{bride.name}</strong> بنت <strong>{val(bride.fatherName, '—')}</strong> سکونت: {val(bride.address, '—')}</>
                ) : <span className="blank-fill-line" />}
              </div>
              <div className="nikkah-cnic-row">
                <span className="cnic-label-inline">قومی شناختی کارڈ دلہن:</span>
                <CnicGrid cnic={bride.cnic} isBlank={isBlankMode} />
              </div>
              <div className="nikkah-cnic-row">
                <span className="cnic-label-inline">قومی شناختی کارڈ والد:</span>
                <CnicGrid cnic={bride.fatherCnic} isBlank={isBlankMode} />
              </div>
            </div>
          </div>

          {/* ——— ۶۔ کالم ۵ اور ۵۔(الف): ازدواجی حیثیت دلہن و بچے ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۵۔ آیا دلہن کنواری ہے یا بیوہ یا مطلقہ<br />
              ۵۔ (الف) اگر دلہن بیوہ یا مطلقہ ہے اور<br />
              اس کے بچے ہیں تو ان کی تعداد اور نام
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                <strong>{val(bride.maritalStatus, 'کنواری')}</strong>
              </div>
              <div className="nikkah-line-text">
                {val(bride.childrenCount) || val(bride.childrenNames) ? (
                  <>تعداد: <strong>{bride.childrenCount}</strong> ، نام: <strong>{bride.childrenNames}</strong></>
                ) : (!isBlankMode && bride.maritalStatus === 'کنواری' ? 'لاگو نہیں' : '')}
              </div>
            </div>
          </div>

          {/* ——— ۷۔ کالم ۶: عمر دلہن ——— */}
          <div className="nikkah-single-line-row">
            <span className="single-q">۶۔ دُلہن کی عمر یا تاریخ پیدائش</span>
            <span className="single-ans">
              {val(bride.age) ? (
                <><strong>{bride.age} سال</strong> {bride.dob ? `(تاریخ پیدائش: ${formatPKDate(bride.dob)})` : ''}</>
              ) : ''}
            </span>
          </div>

          {/* ——— ۸۔ کالم ۷: وکیل دلہن ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۷۔ اگر دلہن کی طرف سے کوئی وکیل مقرر<br />
              کیا گیا ہے تو اس کا نام معہ ولدیت و سکونت
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {val(bride.vakilName) ? (
                  <><strong>{bride.vakilName}</strong> ولد <strong>{val(bride.vakilFatherName, '—')}</strong> سکونت: {val(bride.vakilAddress, '—')}</>
                ) : (!isBlankMode ? 'دلہن بنفسِ نفیس خود حاضر تھی' : '')}
              </div>
            </div>
          </div>

          {/* ——— ۹۔ کالم ۸: گواہان تقرر وکیل دلہن ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۸۔ دلہن کے وکیل کے تقرر کے بارے میں گواہوں<br />
              کے نام معہ ولدیت، سکونت اور ان کی دلہن کے ساتھ رشتہ داری
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                <span className="witness-idx">(1)</span>
                {val(bride.vakilWitness1?.name) ? (
                  <><strong>{bride.vakilWitness1.name}</strong> ولد {val(bride.vakilWitness1.fatherName, '—')} سکونت: {val(bride.vakilWitness1.address, '—')} {bride.vakilWitness1.relation ? `(رشتہ: ${bride.vakilWitness1.relation})` : ''}</>
                ) : <span className="blank-fill-line" />}
              </div>
              <div className="nikkah-line-text">
                <span className="witness-idx">(2)</span>
                {val(bride.vakilWitness2?.name) ? (
                  <><strong>{bride.vakilWitness2.name}</strong> ولد {val(bride.vakilWitness2.fatherName, '—')} سکونت: {val(bride.vakilWitness2.address, '—')} {bride.vakilWitness2.relation ? `(رشتہ: ${bride.vakilWitness2.relation})` : ''}</>
                ) : <span className="blank-fill-line" />}
              </div>
            </div>
          </div>

          {/* ——— ۱۰۔ کالم ۹: وکیل دولہا ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۹۔ اگر دولہا کی طرف سے کوئی وکیل مقرر کیا<br />
              گیا ہے تو اس کا نام معہ ولدیت و سکونت
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {groom.hasVakil && val(groom.vakilName) ? (
                  <><strong>{groom.vakilName}</strong> ولد <strong>{val(groom.vakilFatherName, '—')}</strong> سکونت: {val(groom.vakilAddress, '—')}</>
                ) : (!isBlankMode ? 'دولہا خود حاضر تھا' : '')}
              </div>
            </div>
          </div>

          {/* ——— ۱۱۔ کالم ۱۰: گواہان تقرر وکیل دولہا ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۱۰۔ دولہا کے وکیل کے تقرر کے بارے میں<br />
              گواہوں کے نام معہ ولدیت و سکونت
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                <span className="witness-idx">(1)</span>
                {groom.hasVakil && val(groom.vakilWitness1?.name) ? (
                  <><strong>{groom.vakilWitness1.name}</strong> ولد {val(groom.vakilWitness1.fatherName, '—')} سکونت: {val(groom.vakilWitness1.address, '—')}</>
                ) : <span className="blank-fill-line" />}
              </div>
              <div className="nikkah-line-text">
                <span className="witness-idx">(2)</span>
                {groom.hasVakil && val(groom.vakilWitness2?.name) ? (
                  <><strong>{groom.vakilWitness2.name}</strong> ولد {val(groom.vakilWitness2.fatherName, '—')} سکونت: {val(groom.vakilWitness2.address, '—')}</>
                ) : <span className="blank-fill-line" />}
              </div>
            </div>
          </div>

          {/* ——— ۱۲۔ کالم ۱۱: شادی کے گواہان (شرعی گواہان) ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۱۱۔ شادی کے گواہوں کے نام<br />
              معہ ولدیت و سکونت
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                <span className="witness-idx">(1)</span>
                {val(record.witnessGroom1?.name || record.witness1?.name) ? (
                  <><strong>{val(record.witnessGroom1?.name || record.witness1?.name)}</strong> ولد {val(record.witnessGroom1?.fatherName || record.witness1?.fatherName, '—')} سکونت: {val(record.witnessGroom1?.address || record.witness1?.address, '—')}</>
                ) : <span className="blank-fill-line" />}
              </div>
              <div className="nikkah-line-text">
                <span className="witness-idx">(2)</span>
                {val(record.witnessBride1?.name || record.witnessGroom2?.name || record.witness2?.name) ? (
                  <><strong>{val(record.witnessBride1?.name || record.witnessGroom2?.name || record.witness2?.name)}</strong> ولد {val(record.witnessBride1?.fatherName || record.witnessGroom2?.fatherName || record.witness2?.fatherName, '—')} سکونت: {val(record.witnessBride1?.address || record.witnessGroom2?.address || record.witness2?.address, '—')}</>
                ) : <span className="blank-fill-line" />}
              </div>
            </div>
          </div>

          {/* ——— ۱۳۔ کالم ۱۲: تاریخ شادی ——— */}
          <div className="nikkah-single-line-row">
            <span className="single-q">۱۲۔ شادی سرانجام پانے کی تاریخ</span>
            <span className="single-ans font-num-bold">
              {val(record.nikkahDate) ? (
                <>{formatPKDate(record.nikkahDate)} {hijriStr ? `(مطابق ${hijriStr})` : ''}</>
              ) : ''}
            </span>
          </div>

          {/* ——— ۱۴۔ کالم ۱۳: مہر کی رقم ——— */}
          <div className="nikkah-single-line-row">
            <span className="single-q">۱۳۔ مہر کی رقم</span>
            <span className="single-ans">
              {val(mehr.totalAmount) ? (
                <><strong>{formatMoney(mehr.totalAmount)}</strong> {mehr.totalAmountWords ? `(الفاظ میں: ${mehr.totalAmountWords})` : ''}</>
              ) : ''}
            </span>
          </div>

          {/* ——— ۱۵۔ کالم ۱۴: معجل اور غیر معجل ——— */}
          <div className="nikkah-single-line-row">
            <span className="single-q">۱۴۔ مہر کی کتنی رقم معجل ہے کتنی غیر معجل</span>
            <span className="single-ans">
              {val(mehr.muajjal) || val(mehr.muwajjal) ? (
                <>معجل (نقد فوری): <strong>{formatMoney(mehr.muajjal) || '—'}</strong> | غیر معجل (مؤجل): <strong>{formatMoney(mehr.muwajjal) || '—'}</strong></>
              ) : ''}
            </span>
          </div>

          {/* ——— ۱۶۔ کالم ۱۵: موقع پر ادا شدہ مہر ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۱۵۔ آیا مہر کا کچھ حصہ شادی کے موقعہ پر<br />
              ادا کیا گیا اگر کیا گیا ہے تو کس قدر
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {val(mehr.paidAtNikkah) || (val(mehr.muajjal) ? `${formatMoney(mehr.muajjal)} نقد موقع پر ادا کیا گیا۔` : '')}
              </div>
            </div>
          </div>

          {/* ——— ۱۷۔ کالم ۱۶: جائیداد / سونا ——— */}
          <div className="nikkah-brace-row" style={{ borderBottom: 'none' }}>
            <div className="nikkah-q-box">
              ۱۶۔ آیا پورے مہر یا اس کے کسی حصہ کے عوض میں کوئی<br />
              جائیداد دی گئی ہے اگر دی گئی ہے تو اس جائیداد کی صراحت<br />
              اور اس کی قیمت جو فریقین کے مابین طے پائی ہے۔
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {val(mehr.goldWeight) || val(mehr.propertyDescription) || (!isBlankMode ? 'کوئی جائیداد نہیں دی گئی۔' : '')}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );

  // ——————————————————————————————————————————————————————————
  // صفحہ دوم (بایاں صفحہ: کالم ۱۷ تا ۲۵ مع حلف نامہ و دستخطات)
  // ——————————————————————————————————————————————————————————
  const renderPage2 = (copyItem) => (
    <div className="nikkah-single-page nikkah-page-left">
      <OfficialWatermark show={showWatermark} />

      {/* کنارے کی پبلشر مہر */}
      <div className="nikkah-publisher-margin" aria-hidden="true">
        منشی سلیم اینڈ سنز، پبلشر، کچہری روڈ، لاہور
      </div>

      {/* بیرونی ڈبل بارڈر */}
      <div className="nikkah-border-outer">
        <div className="nikkah-border-inner">

          {/* ——— اوپر کا پرت لیبل ——— */}
          <div className="nikkah-purt-top-header">
            <div className="nikkah-purt-badge-text">
              {copyItem.label}
              <span className="nikkah-purt-sub"> {copyItem.subLabel}</span>
            </div>
          </div>

          {/* ——— ۱۔ کالم ۱۷: خاص شرائط ——— */}
          <div className="nikkah-single-line-row">
            <span className="single-q">۱۷۔ خاص شرائط اگر کوئی ہوں</span>
            <span className="single-ans">
              {val(mehr.specialConditions) || (!isBlankMode ? 'کوئی خاص شرط نہیں۔' : '')}
            </span>
          </div>

          {/* ——— ۲۔ کالم ۱۸: حق طلاق ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۱۸۔ آیا شوہر نے طلاق کا حق بیوی کو تفویض کر دیا ہے<br />
              اگر کر دیا ہے تو کونسی شرائط کے تحت ؟
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {val(mehr.delegatedDivorce, (!isBlankMode ? 'نہیں' : ''))}
              </div>
            </div>
          </div>

          {/* ——— ۳۔ کالم ۱۹: حق طلاق پر پابندی ——— */}
          <div className="nikkah-single-line-row">
            <span className="single-q">۱۹۔ آیا شوہر کے طلاق کے حق پر کسی قسم کی پابندی لگائی گئی ہے ؟</span>
            <span className="single-ans">
              {val(mehr.husbandRestrictions, (!isBlankMode ? 'نہیں' : ''))}
            </span>
          </div>

          {/* ——— ۴۔ کالم ۲۰: مہر و نان و نفقہ دستاویزات ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۲۰۔ آیا شادی کے موقعہ پر مہر و نان و نفقہ وغیرہ سے متعلق کوئی<br />
              دستاویز تیار کی گئی ہے۔ اگر کی گئی ہے تو اس کے مختصر مندرجات
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {val(mehr.dowerDocs, (!isBlankMode ? 'رسید مہر الگ سے تیار کی گئی۔' : ''))}
              </div>
            </div>
          </div>

          {/* ——— ۵۔ کالم ۲۱، ۲۱(الف)، ۲۱(ب): دوسری شادی و بچے ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۲۱۔ آیا دولہا کے یہاں پہلے سے کوئی بیوی موجود ہے اگر ہے تو آیا اس<br />
              نے دوسری شادی کرنے کے لئے مسلم خاندانی قوانین کے آرڈیننس<br />
              ۱۹۶۱ء کے تحت چیئرمین ثالثی کونسل سے اجازت نامہ حاصل کر لیا ہے۔
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {groom.maritalStatus === 'شادی شدہ (دوسری شادی)' || mehr.existingWives === 'ہاں'
                  ? 'ہاں — ثالثی کونسل سے اجازت نامہ حاصل کر لیا گیا۔'
                  : (!isBlankMode ? 'نہیں — پہلے سے کوئی بیوی موجود نہیں۔' : '')}
              </div>
            </div>
          </div>

          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۲۱۔ (الف) آیا دولہا رنڈوا ہے یا طلاق یافتہ ؟<br />
              ۲۱۔ (ب) آیا دولہا کے ہاں پہلے سے بیوی یا بیویاں موجود ہیں ؟<br />
              اگر دولہا رنڈوا یا طلاق یافتہ ہے تو اس کے بچوں کی تعداد اور نام
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                ۲۱۔(الف): <strong>{val(groom.maritalStatus, 'کنوارا')}</strong>
              </div>
              <div className="nikkah-line-text">
                ۲۱۔(ب): {val(groom.childrenCount) || val(groom.childrenNames) ? (
                  <>تعداد: <strong>{groom.childrenCount}</strong> ، نام: <strong>{groom.childrenNames}</strong></>
                ) : (!isBlankMode && groom.maritalStatus === 'کنوارا' ? 'لاگو نہیں' : '')}
              </div>
            </div>
          </div>

          {/* ——— ۶۔ کالم ۲۲: اجازت نامہ ثالثی کونسل ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۲۲۔ نمبر و تاریخ مراسلہ جس کے ذریعے ثالثی کونسل نے<br />
              دولہا کو دوسری شادی کرنے کی اجازت دی ہے۔
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                {val(groom.permissionLetterNoAndDate) || val(mehr.permissionLetter) || (!isBlankMode ? 'لاگو نہیں' : '')}
              </div>
            </div>
          </div>

          {/* ——— ۷۔ کالم ۲۳: نکاح خواں ——— */}
          <div className="nikkah-brace-row">
            <div className="nikkah-q-box">
              ۲۳۔ نکاح خواں کا نام اور ولدیت معہ پتہ۔
            </div>
            <UrduBrace />
            <div className="nikkah-ans-box">
              <div className="nikkah-line-text">
                <strong>{getNikkahKhawanLine()}</strong>
              </div>
            </div>
          </div>

          {/* ——— ۸۔ کالم ۲۴: تاریخ اندراج ——— */}
          <div className="nikkah-single-line-row">
            <span className="single-q">۲۴۔ شادی کو درج رجسٹر کرانے کی تاریخ</span>
            <span className="single-ans font-num-bold">
              {formatPKDate(record.registrationDate || record.nikkahDate)}
            </span>
          </div>

          {/* ——— ۹۔ کالم ۲۵: فیس ——— */}
          <div className="nikkah-single-line-row" style={{ borderBottom: '2px solid #000' }}>
            <span className="single-q">۲۵۔ فیس رجسٹریشن جو ادا کی گئی۔</span>
            <span className="single-ans">
              <strong>{formatMoney(fee.agreedAmount || fee.receivedAmount || 'حسب معمول')}</strong>
            </span>
          </div>

          {/* ——— ۱۰۔ حلف نامہ برائے ختم نبوت ——— */}
          <div className="nikkah-halaf-section">
            <div className="nikkah-halaf-title">حلف نامہ</div>
            <div className="nikkah-halaf-body">
              ۲۶۔ "میں مسلمان ہوں اور نبی حضرت محمد ﷺ کے آخری، حتمی اور غیر مشروط خاتم النبیین ہونے پر ایمان رکھتا/رکھتی ہوں۔ میں ایسے کسی بھی شخص کو نہیں مانتا/مانتی ہوں جو محمد ﷺ کے بعد لفظ "نبی" کی کسی بھی تشریح یا کسی بھی ممکنہ حوالے سے نبی ہونے کا دعویٰ کرے، یا نبوت کے ایسے مدعی کو نبی یا مذہبی مصلح یا مسلمان ہی نہیں مانتا/مانتی ہوں۔ میں مرزا غلام احمد قادیانی کو جھوٹا نبی سمجھتا/سمجھتی ہوں اور اس کے لاہوری یا قادیانی گروپ سے تعلق رکھنے والے پیروکاروں کو غیر مسلم سمجھتا/سمجھتی ہوں۔"
            </div>
          </div>

          {/* ——— ۱۱۔ دستخط و شناختی کارڈ باکسز (۱۰ خانے ۲ کالمز میں) ——— */}
          <div className="nikkah-sig-grid-container">

            {/* ——— دایاں کالم (Right Column) ——— */}
            <div className="nikkah-sig-col">

              {/* ۱۔ دولہا یا وکیل دولہا */}
              <div className="sig-item-box">
                <div className="sig-item-title">دولہا یا اس کے وکیل کے دستخط</div>
                <div className="sig-draw-line">
                  {signs.groomSignatureImg && !isBlankMode && (
                    <img src={signs.groomSignatureImg} alt="" className="sig-draw-img" />
                  )}
                </div>
                <div className="sig-item-name">{val(groom.name, '—')}</div>
                <CnicGrid cnic={groom.cnic} isBlank={isBlankMode} />
              </div>

              {/* ۲۔ دلہن اور وکیل دلہن (ساتھ ساتھ) */}
              <div className="sig-dual-box">
                <div className="sig-sub-half">
                  <div className="sig-item-title">دلہن کے دستخط</div>
                  <div className="sig-draw-line">
                    {signs.brideSignatureImg && !isBlankMode && (
                      <img src={signs.brideSignatureImg} alt="" className="sig-draw-img" />
                    )}
                  </div>
                  <div className="sig-item-name">{val(bride.name, '—')}</div>
                  <CnicGrid cnic={bride.cnic} isBlank={isBlankMode} />
                </div>
                <div className="sig-sub-half">
                  <div className="sig-item-title">دلہن کے وکیل کے دستخط</div>
                  <div className="sig-draw-line">
                    {signs.brideVakilSignatureImg && !isBlankMode && (
                      <img src={signs.brideVakilSignatureImg} alt="" className="sig-draw-img" />
                    )}
                  </div>
                  <div className="sig-item-name">{val(bride.vakilName, 'اگر مقرر ہو')}</div>
                  <CnicGrid cnic={bride.vakilCnic} isBlank={isBlankMode} />
                </div>
              </div>

              {/* ۳۔ شادی کے گواہان کے دستخط (۱ اور ۲) */}
              <div className="sig-item-box">
                <div className="sig-item-title">شادی کے گواہان کے دستخط</div>
                
                {/* گواہ ۱ */}
                <div className="sig-witness-unit">
                  <div className="sig-witness-header">
                    <span className="w-num">(1)</span>
                    <span className="w-name">{val(record.witnessGroom1?.name || record.witness1?.name, '—')}</span>
                  </div>
                  <div className="sig-draw-line">
                    {signs.shariWitness1SignatureImg && !isBlankMode && (
                      <img src={signs.shariWitness1SignatureImg} alt="" className="sig-draw-img" />
                    )}
                  </div>
                  <CnicGrid cnic={record.witnessGroom1?.cnic || record.witness1?.cnic} isBlank={isBlankMode} />
                </div>

                {/* گواہ ۲ */}
                <div className="sig-witness-unit" style={{ marginTop: '4px' }}>
                  <div className="sig-witness-header">
                    <span className="w-num">(2)</span>
                    <span className="w-name">{val(record.witnessBride1?.name || record.witnessGroom2?.name || record.witness2?.name, '—')}</span>
                  </div>
                  <div className="sig-draw-line">
                    {signs.shariWitness2SignatureImg && !isBlankMode && (
                      <img src={signs.shariWitness2SignatureImg} alt="" className="sig-draw-img" />
                    )}
                  </div>
                  <CnicGrid cnic={record.witnessBride1?.cnic || record.witnessGroom2?.cnic || record.witness2?.cnic} isBlank={isBlankMode} />
                </div>
              </div>

              {/* ۴۔ نکاح رجسٹرار کے دستخط اور مہر */}
              <div className="sig-item-box">
                <div className="sig-item-title">نکاح رجسٹرار کے دستخط اور مہر</div>
                <div className="sig-draw-line" style={{ minHeight: '38px' }}>
                  {signs.registrarSealImg && !isBlankMode && (
                    <img src={signs.registrarSealImg} alt="" className="sig-draw-img" />
                  )}
                </div>
                <div className="sig-item-name">{val(record.registrar?.name || profile?.name, '—')}</div>
                <CnicGrid cnic={record.registrar?.cnic || profile?.cnic} isBlank={isBlankMode} />
              </div>

            </div>

            {/* ——— بایاں کالم (Left Column) ——— */}
            <div className="nikkah-sig-col">

              {/* ۱۔ دولہا کے وکیل کے تقرر کے گواہان */}
              <div className="sig-item-box">
                <div className="sig-item-title">دولہا کے وکیل کے تقرر کے گواہان کے دستخط</div>
                
                {/* گواہ ۱ */}
                <div className="sig-witness-unit">
                  <div className="sig-witness-header">
                    <span className="w-num">(1)</span>
                    <span className="w-name">{val(groom.vakilWitness1?.name, '—')}</span>
                  </div>
                  <div className="sig-draw-line">
                    {signs.groomVakilWitness1SignatureImg && !isBlankMode && (
                      <img src={signs.groomVakilWitness1SignatureImg} alt="" className="sig-draw-img" />
                    )}
                  </div>
                  <CnicGrid cnic={groom.vakilWitness1?.cnic} isBlank={isBlankMode} />
                </div>

                {/* گواہ ۲ */}
                <div className="sig-witness-unit" style={{ marginTop: '4px' }}>
                  <div className="sig-witness-header">
                    <span className="w-num">(2)</span>
                    <span className="w-name">{val(groom.vakilWitness2?.name, '—')}</span>
                  </div>
                  <div className="sig-draw-line">
                    {signs.groomVakilWitness2SignatureImg && !isBlankMode && (
                      <img src={signs.groomVakilWitness2SignatureImg} alt="" className="sig-draw-img" />
                    )}
                  </div>
                  <CnicGrid cnic={groom.vakilWitness2?.cnic} isBlank={isBlankMode} />
                </div>
              </div>

              {/* ۲۔ دلہن کے وکیل کے تقرر کے گواہان */}
              <div className="sig-item-box">
                <div className="sig-item-title">دلہن کے وکیل کے تقرر کے گواہان کے دستخط</div>
                
                {/* گواہ ۱ */}
                <div className="sig-witness-unit">
                  <div className="sig-witness-header">
                    <span className="w-num">(1)</span>
                    <span className="w-name">{val(bride.vakilWitness1?.name, '—')}</span>
                  </div>
                  <div className="sig-draw-line">
                    {signs.marriageWitness1SignatureImg && !isBlankMode && (
                      <img src={signs.marriageWitness1SignatureImg} alt="" className="sig-draw-img" />
                    )}
                  </div>
                  <CnicGrid cnic={bride.vakilWitness1?.cnic} isBlank={isBlankMode} />
                </div>

                {/* گواہ ۲ */}
                <div className="sig-witness-unit" style={{ marginTop: '4px' }}>
                  <div className="sig-witness-header">
                    <span className="w-num">(2)</span>
                    <span className="w-name">{val(bride.vakilWitness2?.name, '—')}</span>
                  </div>
                  <div className="sig-draw-line">
                    {signs.marriageWitness2SignatureImg && !isBlankMode && (
                      <img src={signs.marriageWitness2SignatureImg} alt="" className="sig-draw-img" />
                    )}
                  </div>
                  <CnicGrid cnic={bride.vakilWitness2?.cnic} isBlank={isBlankMode} />
                </div>
              </div>

              {/* ۳۔ نکاح خواں کے دستخط */}
              <div className="sig-item-box">
                <div className="sig-item-title">نکاح خواں کے دستخط</div>
                <div className="sig-draw-line" style={{ minHeight: '38px' }}>
                  {signs.nikkahKhawanSignatureImg && !isBlankMode && (
                    <img src={signs.nikkahKhawanSignatureImg} alt="" className="sig-draw-img" />
                  )}
                </div>
                <div className="sig-item-name">{val(record.nikkahKhawan?.name || profile?.name, '—')}</div>
                <CnicGrid cnic={record.nikkahKhawan?.cnic || profile?.cnic} isBlank={isBlankMode} />
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );

  // ——————————————————————————————————————————————————————————
  // ایک مکمل پرت (Copy) رینڈر کرنا
  // ——————————————————————————————————————————————————————————
  const renderSingleCopy = (copyItem, idx) => {
    const isA3 = paperSize === 'a3_landscape';

    return (
      <div 
        key={copyItem.id}
        className={`nikkah-copy-wrapper ${isA3 ? 'nikkah-a3-mode' : 'nikkah-portrait-mode'}`}
        style={{
          pageBreakAfter: idx < 3 ? 'always' : 'auto',
          breakAfter: idx < 3 ? 'page' : 'auto',
          marginBottom: '30px'
        }}
      >
        {isA3 ? (
          // A3 کھلا رجسٹر موڈ: دایاں صفحہ (کالم ۱ تا ۱۶) اور بایاں صفحہ (کالم ۱۷ تا ۲۵) آمنے سامنے
          <div className="nikkah-a3-spread-container" dir="rtl">
            {renderPage1(copyItem)}
            {renderPage2(copyItem)}
          </div>
        ) : (
          // لیگل یا A4 پورٹریٹ موڈ: صفحہ اول، پھر صفحہ دوم
          <div className="nikkah-portrait-container" dir="rtl">
            <div className="portrait-page-sheet" style={{ pageBreakAfter: 'always', breakAfter: 'page' }}>
              {renderPage1(copyItem)}
            </div>
            <div className="portrait-page-sheet">
              {renderPage2(copyItem)}
            </div>
          </div>
        )}
      </div>
    );
  };

  const activeCopies = selectedCopy === 'all' 
    ? COPIES 
    : [COPIES.find((c) => c.id === selectedCopy) || COPIES[0]];

  return (
    <div className="modal-overlay">
      {/* پیپر سائز کے مطابق پرنٹنگ میڈیا رولز */}
      <style>{`
        @media print {
          @page {
            size: ${paperSize === 'a3_landscape' ? 'A3 landscape' : paperSize === 'legal_portrait' ? 'legal portrait' : 'A4 portrait'} !important;
            margin: ${paperSize === 'a3_landscape' ? '6mm 8mm' : '7mm 9mm'} !important;
          }
        }
      `}</style>

      <div className="modal-dialog" style={{ maxWidth: paperSize === 'a3_landscape' ? '1280px' : '960px', background: '#e2e8f0' }}>

        {/* ٹول بار */}
        <div
          className="no-print"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 18px',
            background: 'var(--bg-card)',
            borderBottom: '2px solid var(--border-color)',
            position: 'sticky',
            top: 0,
            zIndex: 30,
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          {/* عنوان */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--primary-800)', fontFamily: 'var(--font-nastaliq)' }}>
              سرکاری نکاح نامہ (فارم دوم) — طباعت
            </span>
            <span className="badge badge-gold font-num">سیریل: {record.serialNo || '—'}</span>
          </div>

          {/* کنٹرولز */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {/* کاغذ سائز */}
            <div className="select-wrapper-compact">
              <span className="ctrl-label">کاغذ:</span>
              <select
                className="form-control compact-select"
                value={paperSize}
                onChange={(e) => setPaperSize(e.target.value)}
              >
                <option value="a3_landscape">A3 لینڈ اسکیپ (کھلا رجسٹر - تصویر جیسا)</option>
                <option value="legal_portrait">لیگل سائز (کچہری اسٹینڈرڈ ۲ صفحات)</option>
                <option value="a4_portrait">A4 سائز (عام پرنٹرز ۲ صفحات)</option>
              </select>
            </div>

            {/* پرت کا انتخاب */}
            <div className="select-wrapper-compact">
              <span className="ctrl-label">پرت:</span>
              <select
                className="form-control compact-select"
                value={selectedCopy}
                onChange={(e) => setSelectedCopy(e.target.value)}
              >
                <option value="all">چاروں سرکاری پرت (All 4 Copies)</option>
                <option value="copy1">پرتِ اوّل — اصل (یونین کونسل)</option>
                <option value="copy2">پرتِ دوم — دولہا</option>
                <option value="copy3">پرتِ سوم — دلہن</option>
                <option value="copy4">پرتِ چہارم — نکاح رجسٹرار</option>
              </select>
            </div>

            {/* مواد کا موڈ */}
            <button
              type="button"
              className={`btn btn-sm ${isBlankMode ? 'btn-warning' : 'btn-outline'}`}
              onClick={() => setIsBlankMode(!isBlankMode)}
              title="ڈیجیٹل بھرا ہوا یا ہاتھ سے لکھنے کے لیے خالی فارم"
            >
              <FileText size={15} />
              <span>{isBlankMode ? 'خالی فارم موڈ' : 'ڈیجیٹل ڈیٹا موڈ'}</span>
            </button>

            {/* واٹر مارک */}
            <button
              type="button"
              className={`btn btn-sm ${showWatermark ? 'btn-outline-primary' : 'btn-outline'}`}
              onClick={() => setShowWatermark(!showWatermark)}
              title="حکومت پنجاب واٹر مارک"
            >
              <Sparkles size={15} />
              <span>{showWatermark ? 'واٹر مارک: آن' : 'واٹر مارک: آف'}</span>
            </button>
          </div>

          {/* ایکشنز */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-primary" onClick={handlePrint} style={{ fontWeight: 700 }}>
              <Printer size={17} />
              <span>پرنٹ نکالیں / PDF</span>
            </button>
            <button className="btn-icon" onClick={onClose} title="بند کریں">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* پرنٹ ایریا */}
        <div className="nikkah-print-stage" style={{ padding: '16px', background: '#cbd5e1' }}>
          {activeCopies.map((copyItem, idx) => renderSingleCopy(copyItem, idx))}
        </div>

      </div>
    </div>
  );
}
