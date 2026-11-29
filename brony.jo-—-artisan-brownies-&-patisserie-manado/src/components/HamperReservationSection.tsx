import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Gift,
  BadgeCheck,
  Ribbon,
  Truck,
  Headphones,
  Package,
  Sparkles,
  Cake,
  FilePenLine,
  Lock,
  MessageCircle,
  X,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import {
  EVENT_TYPES,
  HAMPER_PACKAGES,
  buildWhatsAppUrl,
  sanitizePlainText,
} from '../data/bronyjoData';

interface SubmittedReservation {
  name: string;
  phone: string;
  eventType: string;
  packageType: string;
  qty: string;
  date: string;
  notes: string;
}

const QUICK_PACKAGES = [
  {
    icon: Package,
    title: 'Royal Box',
    subtitle: 'Brownies + Cookies',
    targetPackage: HAMPER_PACKAGES[1],
  },
  {
    icon: Sparkles,
    title: 'Classic Tin',
    subtitle: 'Duo Brownies Bar',
    targetPackage: HAMPER_PACKAGES[0],
  },
  {
    icon: Cake,
    title: 'Cheesecake Box',
    subtitle: 'Whole San Sebastián',
    targetPackage: HAMPER_PACKAGES[3],
  },
];

const BENEFITS = [
  {
    icon: BadgeCheck,
    title: 'Early Bird Booking & Slot Terjamin',
    desc: 'Jaminan kesegaran oven-baked pada tanggal perayaan tanpa khawatir kehabisan kuota batch dapur.',
  },
  {
    icon: Ribbon,
    title: 'Free Custom Greeting Card & Pita Satin',
    desc: 'Personalisasi ucapan hangat dengan tipografi estetik dan pita satin berlogo Brony.Jo warna tembaga.',
  },
  {
    icon: Truck,
    title: 'Kurir Khusus & Multi-Alamat Manado',
    desc: 'Kemasan hardbox kedap udara dikawal pengantaran langsung ke kerabat, kolega bisnis, atau relasi Anda.',
  },
  {
    icon: Headphones,
    title: 'Konsultasi Khusus Corporate & Acara',
    desc: 'Penyesuaian budget, faktur resmi perusahaan, dan tester sampel untuk pemesanan kuantitas besar.',
  },
];

export function HamperReservationSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [packageType, setPackageType] = useState(HAMPER_PACKAGES[0]);
  const [qty, setQty] = useState('5');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedData, setSubmittedData] = useState<SubmittedReservation | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const buildReservationMessage = (data: SubmittedReservation) => {
    let message =
      'Halo Concierge BRONY.JO Manado,\n\nSaya ingin melakukan *Reservasi Hamper & Souvenir Spesial*:\n';
    message += `• *Nama Pemesan*: ${data.name}\n`;
    message += `• *Nomor WhatsApp*: ${data.phone}\n`;
    message += `• *Momen Acara*: ${data.eventType}\n`;
    message += `• *Paket Terpilih*: ${data.packageType}\n`;
    message += `• *Jumlah Box*: ${data.qty} Box\n`;
    message += `• *Tanggal Pengiriman*: ${data.date}\n`;
    if (data.notes) {
      message += `• *Catatan Kartu/Alamat*: ${data.notes}\n`;
    }
    message +=
      '\nMohon informasi ketersediaan slot batch dan panduan invoice/pembayaran. Terima kasih!';
    return message;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = sanitizePlainText(name, 100);
    const trimmedPhone = sanitizePlainText(phone, 24);
    const trimmedNotes = sanitizePlainText(notes, 400);

    if (!trimmedName || !trimmedPhone || !date) {
      setFormError(
        'Mohon lengkapi nama pemesan, nomor WhatsApp aktif, dan tanggal pengantaran.'
      );
      return;
    }

    const digitsOnlyPhone = trimmedPhone.replace(/\D/g, '');
    if (!/^[+\d\s()-]{8,24}$/.test(trimmedPhone) || digitsOnlyPhone.length < 8 || digitsOnlyPhone.length > 15) {
      setFormError(
        'Mohon masukkan nomor WhatsApp yang valid (8–15 digit angka).'
      );
      return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setFormError('Format tanggal pengantaran tidak valid.');
      return;
    }

    const parsedQty = Number.parseInt(qty, 10);
    if (!Number.isFinite(parsedQty) || parsedQty < 1 || parsedQty > 500) {
      setFormError('Jumlah box harus antara 1 hingga 500 box.');
      return;
    }

    const safeEventType = EVENT_TYPES.includes(eventType) ? eventType : EVENT_TYPES[0];
    const safePackageType = HAMPER_PACKAGES.includes(packageType)
      ? packageType
      : HAMPER_PACKAGES[0];

    setFormError('');
    setSubmittedData({
      name: trimmedName,
      phone: trimmedPhone,
      eventType: safeEventType,
      packageType: safePackageType,
      qty: String(parsedQty),
      date,
      notes: trimmedNotes,
    });
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(buildReservationMessage(submittedData));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="reservasi-hampers"
      data-gsap-section
      className="w-full bg-surface-container-low py-12 lg:py-24 border-t border-surface-container-high"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 mb-12">
          <div data-gsap-stagger>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-surface-container-highest text-tertiary-ink border border-outline-variant/30 text-[11px] uppercase tracking-widest font-bold shadow-sm">
              <Gift className="w-3.5 h-3.5 text-tertiary-ink" aria-hidden="true" />
              <span>Kurasi Hari Raya &amp; Corporate Gifts</span>
            </span>
          </div>
          <div className="overflow-hidden">
            <h2
              data-gsap-line
              className="font-serif text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] tracking-[-0.01em] text-accent font-semibold [text-wrap:balance]"
            >
              Reservasi Hamper &amp; Souvenir Eksklusif
            </h2>
          </div>
          <div
            data-gsap-rule
            aria-hidden="true"
            className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent"
          />
          <div className="overflow-hidden">
            <p
              data-gsap-line
              className="text-[16px] leading-[26px] text-on-surface-variant"
            >
              Ketersediaan slot terbatas untuk menjaga kesegaran batch panggangan harian.
              Amankan slot kirim dan personalisasi pita serta kartu ucapan Anda.
            </p>
          </div>
        </div>

        {/* Content Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Info & Benefits */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div
              data-gsap-stagger
              className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm border border-outline-variant/30 flex flex-col space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-surface-container-high">
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                  Slot Batch Terbatas
                </span>
                <span className="text-[11px] font-semibold text-[#2e140b] bg-secondary-container px-2.5 py-0.5 rounded-full">
                  H-30 s/d H-3
                </span>
              </div>

              <div className="space-y-3.5">
                {BENEFITS.map((benefit) => {
                  const IconComp = benefit.icon;
                  return (
                    <div key={benefit.title} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary-fixed/40 dark:bg-primary-fixed/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <IconComp className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-[15px] text-on-surface font-semibold">
                          {benefit.title}
                        </h4>
                        <p className="text-[13px] text-on-surface-variant leading-snug mt-0.5">
                          {benefit.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mini Preview Paket Hamper */}
            <div
              data-gsap-stagger
              className="p-4 rounded-2xl bg-surface-container border border-outline-variant/25 space-y-2"
            >
              <span className="text-[11px] uppercase tracking-wider text-tertiary-ink block font-bold">
                Pilihan Favorit Klien (Klik untuk pilih):
              </span>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {QUICK_PACKAGES.map((pkg, idx) => {
                  const IconComp = pkg.icon;
                  const isSelected = packageType === pkg.targetPackage;
                  return (
                    <motion.button
                      key={pkg.title}
                      type="button"
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileHover={{
                        y: -4,
                        scale: 1.03,
                        transition: { type: 'spring', stiffness: 360, damping: 22 },
                      }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      onClick={() => setPackageType(pkg.targetPackage)}
                      className={`p-2.5 rounded-xl text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isSelected
                          ? 'bg-primary-fixed/60 dark:bg-primary-fixed/20 ring-1 ring-accent shadow-sm'
                          : 'bg-surface-container-lowest hover:bg-surface shadow-xs hover:shadow-md dark:border dark:border-outline-variant/25'
                      }`}
                    >
                      <IconComp className="w-5 h-5 text-accent mx-auto" aria-hidden="true" />
                      <p className="text-[12px] font-semibold text-on-surface mt-1 truncate">
                        {pkg.title}
                      </p>
                      <span className="text-[10px] text-accent block truncate">
                        {pkg.subtitle}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Reservation Form */}
          <div data-gsap-stagger className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 lg:p-8 rounded-2xl bg-surface-container-lowest shadow-md border border-outline-variant/30 flex flex-col space-y-4"
            >
              <div className="border-b border-surface-container-high pb-3 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-[18px] leading-[26px] text-accent font-semibold">
                    Formulir Reservasi Hamper
                  </h3>
                  <p className="text-[13px] text-on-surface-variant">
                    Data langsung terintegrasi ke WhatsApp Concierge BRONY.JO
                  </p>
                </div>
                <FilePenLine className="w-7 h-7 text-tertiary-ink shrink-0" aria-hidden="true" />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-error-container text-on-error-container text-sm flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="pic_name"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Nama Pemesan / Perusahaan *
                  </label>
                  <input
                    id="pic_name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Ibu Jessica / PT Tri Citra"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="pic_phone"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Nomor WhatsApp Aktif *
                  </label>
                  <input
                    id="pic_phone"
                    type="tel"
                    required
                    maxLength={24}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0812-XXXX-XXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="event_type"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Momen / Jenis Acara *
                  </label>
                  <select
                    id="event_type"
                    required
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  >
                    {EVENT_TYPES.map((ev) => (
                      <option key={ev} value={ev}>
                        {ev}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="package_type"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Pilihan Paket / Koleksi *
                  </label>
                  <select
                    id="package_type"
                    required
                    value={packageType}
                    onChange={(e) => setPackageType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  >
                    {HAMPER_PACKAGES.map((pkg) => (
                      <option key={pkg} value={pkg}>
                        {pkg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="order_qty"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Estimasi Jumlah Box (Pcs) *
                  </label>
                  <input
                    id="order_qty"
                    type="number"
                    min={1}
                    max={500}
                    required
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    placeholder="Min. 3 box"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-[14px] tabular-nums focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="delivery_date"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Tanggal Pengantaran / Pick-up *
                  </label>
                  <input
                    id="delivery_date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>

              {/* Row 4 */}
              <div className="flex flex-col space-y-1.5">
                <label
                  htmlFor="special_notes"
                  className="text-[12px] font-semibold text-on-surface"
                >
                  Pesan Khusus di Kartu Ucapan / Catatan Alamat
                </label>
                <textarea
                  id="special_notes"
                  rows={3}
                  maxLength={400}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: 'Selamat Hari Raya Idul Fitri - Dari Keluarga Tan & Rekan', kirim bertahap ke 2 alamat kantor di Tikala dan Wenang."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>

              {/* Action Button & Assurance */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-on-surface-variant text-[12px]">
                  <Lock className="w-4 h-4 text-tertiary-ink shrink-0" aria-hidden="true" />
                  <span>Data privasi aman • Dikonfirmasi tim reservasi</span>
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Kirim Formulir Reservasi via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmation Summary Modal */}
      {submittedData && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSubmittedData(null)}
        >
          <div
            data-lenis-prevent
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-container-lowest p-6 sm:p-7 shadow-2xl border border-outline-variant/40 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-surface-container-high pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary-ink">
                  Ringkasan Reservasi Siap Dikirim
                </span>
                <h3
                  id="reservation-modal-title"
                  className="font-serif text-2xl text-accent font-semibold mt-0.5"
                >
                  Konfirmasi Hamper BRONY.JO
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedData(null)}
                aria-label="Tutup modal konfirmasi"
                className="w-9 h-9 rounded-full bg-surface-container text-on-surface hover:text-accent flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Pemesan</span>
                <span className="font-semibold text-on-surface text-right">
                  {submittedData.name}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">WhatsApp</span>
                <span className="font-semibold text-on-surface tabular-nums text-right">
                  {submittedData.phone}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Momen</span>
                <span className="font-semibold text-on-surface text-right">
                  {submittedData.eventType}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Paket</span>
                <span className="font-semibold text-on-surface text-right">
                  {submittedData.packageType}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Jumlah &amp; Tanggal</span>
                <span className="font-semibold text-accent tabular-nums text-right">
                  {submittedData.qty} Box · {submittedData.date}
                </span>
              </div>
              {submittedData.notes && (
                <div className="pt-2 border-t border-outline-variant/30">
                  <span className="text-xs text-on-surface-variant block mb-0.5">
                    Catatan Kartu / Alamat:
                  </span>
                  <p className="text-xs text-on-surface">{submittedData.notes}</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-high text-on-surface hover:text-accent text-sm font-semibold transition-colors cursor-pointer"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-4 h-4 text-accent" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Pesan</span>
                  </>
                )}
              </button>

              <a
                href={buildWhatsAppUrl(buildReservationMessage(submittedData))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Lanjutkan ke WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
