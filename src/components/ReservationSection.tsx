import { useState, FormEvent } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

interface ReservationFormState {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof ReservationFormState, string>>;

const INITIAL_STATE: ReservationFormState = {
  fullName: '',
  phone: '',
  email: '',
  date: '',
  time: '20:00',
  guests: '2',
  notes: '',
};

const TIME_SLOTS = [
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
];

export function ReservationSection() {
  const [form, setForm] = useState<ReservationFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<ReservationFormState | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  function validate(values: ReservationFormState): FormErrors {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Veuillez renseigner votre nom et prénom.';
    }

    const cleanPhone = values.phone.replace(/[\s.-]/g, '');
    if (!cleanPhone || !/^\+?\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide.';
    }

    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse e-mail valide.';
    }

    if (!values.date) {
      nextErrors.date = 'Veuillez choisir une date.';
    } else if (values.date < todayIso) {
      nextErrors.date = 'Veuillez sélectionner une date à venir.';
    }

    if (!values.time) {
      nextErrors.time = 'Veuillez sélectionner une heure.';
    }

    const guestsNum = Number(values.guests);
    if (!values.guests || Number.isNaN(guestsNum) || guestsNum < 1 || guestsNum > 20) {
      nextErrors.guests = 'Veuillez indiquer entre 1 et 20 personnes.';
    }

    return nextErrors;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRequest({ ...form });
  }

  function handleFieldChange<K extends keyof ReservationFormState>(
    field: K,
    value: ReservationFormState[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  const whatsappSummaryUrl = submittedRequest
    ? `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        `Bonjour Italiano Vero, je souhaite réserver une table :\n• Nom : ${submittedRequest.fullName}\n• Téléphone : ${submittedRequest.phone}\n• Date : ${submittedRequest.date} à ${submittedRequest.time}\n• Convives : ${submittedRequest.guests} personne(s)${
          submittedRequest.notes ? `\n• Demandes particulières : ${submittedRequest.notes}` : ''
        }`,
      )}`
    : '#';

  return (
    <section id="reservation" className="bg-[#183D32] text-[#F7F2E8] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#E7DCC9] mb-3">
              Réservation en ligne
            </p>
            <h2
              className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7F2E8] leading-[1.12] mb-5"
              style={{ textWrap: 'balance' }}
            >
              Préparez votre table chez Italiano Vero
            </h2>
            <p className="text-base text-[#E7DCC9]/90 leading-relaxed mb-8">
              Que ce soit pour un déjeuner d&rsquo;affaires, un dîner en tête-à-tête ou un moment
              convivial en famille à Casablanca, préparez votre demande de table ci-contre.
            </p>

            <div className="space-y-4 pt-6 border-t border-[#F7F2E8]/15 text-sm text-[#E7DCC9]">
              <p>
                <span className="font-semibold text-[#F7F2E8]">Ville :</span>{' '}
                {RESTAURANT_CONFIG.city}, {RESTAURANT_CONFIG.country}
              </p>
              <p>
                <span className="font-semibold text-[#F7F2E8]">Horaires :</span>{' '}
                {RESTAURANT_CONFIG.hours[0].value}
              </p>
              <p>
                <span className="font-semibold text-[#F7F2E8]">Groupes &amp; demandes spéciales :</span>{' '}
                Précisez vos allergies, préférences de table ou occasions particulières dans le
                formulaire.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-[#F7F2E8] text-[#20201D] rounded-sm p-6 sm:p-10 shadow-xl">
            {submittedRequest ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-start gap-3.5 pb-5 border-b border-[#20201D]/12">
                  <CheckCircle2
                    className="w-6 h-6 text-[#183D32] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#183D32]">
                      Demande de réservation enregistrée (aperçu)
                    </h3>
                    <p className="text-sm text-[#20201D]/80 mt-1.5 leading-relaxed">
                      Vos informations ont bien été validées et préparées. Aucun système de
                      réservation automatique n&rsquo;étant encore connecté à ce site, votre table
                      n&rsquo;est pas confirmée automatiquement : merci de finaliser votre demande
                      par WhatsApp ou par téléphone auprès du restaurant.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#E7DCC9]/45 p-5 rounded-sm border border-[#20201D]/10">
                  <div>
                    <dt className="text-xs text-[#20201D]/65">Nom et prénom</dt>
                    <dd className="font-semibold text-[#20201D] mt-0.5">
                      {submittedRequest.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#20201D]/65">Téléphone</dt>
                    <dd className="font-semibold text-[#20201D] tabular-nums mt-0.5">
                      {submittedRequest.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#20201D]/65">E-mail</dt>
                    <dd className="font-semibold text-[#20201D] mt-0.5">
                      {submittedRequest.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#20201D]/65">Date &amp; Heure</dt>
                    <dd className="font-semibold text-[#20201D] tabular-nums mt-0.5">
                      {submittedRequest.date} à {submittedRequest.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#20201D]/65">Nombre de personnes</dt>
                    <dd className="font-semibold text-[#20201D] tabular-nums mt-0.5">
                      {submittedRequest.guests}{' '}
                      {Number(submittedRequest.guests) > 1 ? 'personnes' : 'personne'}
                    </dd>
                  </div>
                  {submittedRequest.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#20201D]/65">Demandes particulières</dt>
                      <dd className="font-medium text-[#20201D] mt-0.5">
                        {submittedRequest.notes}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-sm bg-[#183D32] text-[#F7F2E8] hover:bg-[#122F26] transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Envoyer via WhatsApp</span>
                  </a>

                  <a
                    href={RESTAURANT_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-sm border border-[#20201D]/20 text-[#20201D] hover:bg-[#E7DCC9]/60 transition-colors min-h-[44px]"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Appeler le restaurant</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRequest(null);
                      setForm(INITIAL_STATE);
                    }}
                    className="px-4 py-3 text-sm font-medium text-[#B83A32] hover:underline cursor-pointer min-h-[44px]"
                  >
                    Nouvelle demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-fullname"
                      className="block text-sm font-medium text-[#20201D] mb-1.5"
                    >
                      Nom et prénom <span className="text-[#B83A32]">*</span>
                    </label>
                    <input
                      id="res-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Ex. Sofia Benali"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'err-fullname' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#20201D]/20 rounded-sm focus:outline-none focus:border-[#183D32] focus:ring-1 focus:ring-[#183D32]"
                    />
                    {errors.fullName && (
                      <p id="err-fullname" role="alert" className="mt-1.5 text-xs text-[#B83A32] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-sm font-medium text-[#20201D] mb-1.5"
                    >
                      Numéro de téléphone <span className="text-[#B83A32]">*</span>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+212 6 XX XX XX XX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#20201D]/20 rounded-sm focus:outline-none focus:border-[#183D32] focus:ring-1 focus:ring-[#183D32] tabular-nums"
                    />
                    {errors.phone && (
                      <p id="err-phone" role="alert" className="mt-1.5 text-xs text-[#B83A32] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-sm font-medium text-[#20201D] mb-1.5"
                    >
                      Adresse e-mail <span className="text-[#B83A32]">*</span>
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="nom@exemple.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#20201D]/20 rounded-sm focus:outline-none focus:border-[#183D32] focus:ring-1 focus:ring-[#183D32]"
                    />
                    {errors.email && (
                      <p id="err-email" role="alert" className="mt-1.5 text-xs text-[#B83A32] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-sm font-medium text-[#20201D] mb-1.5"
                    >
                      Nombre de personnes <span className="text-[#B83A32]">*</span>
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => handleFieldChange('guests', e.target.value)}
                      aria-invalid={Boolean(errors.guests)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#20201D]/20 rounded-sm focus:outline-none focus:border-[#183D32] focus:ring-1 focus:ring-[#183D32] tabular-nums"
                    >
                      {Array.from({ length: 12 }, (_, idx) => idx + 1).map((n) => (
                        <option key={n} value={String(n)}>
                          {n} {n > 1 ? 'personnes' : 'personne'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-sm font-medium text-[#20201D] mb-1.5"
                    >
                      Date souhaitée <span className="text-[#B83A32]">*</span>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={todayIso}
                      value={form.date}
                      onChange={(e) => handleFieldChange('date', e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'err-date' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#20201D]/20 rounded-sm focus:outline-none focus:border-[#183D32] focus:ring-1 focus:ring-[#183D32] tabular-nums"
                    />
                    {errors.date && (
                      <p id="err-date" role="alert" className="mt-1.5 text-xs text-[#B83A32] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-sm font-medium text-[#20201D] mb-1.5"
                    >
                      Heure souhaitée <span className="text-[#B83A32]">*</span>
                    </label>
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => handleFieldChange('time', e.target.value)}
                      aria-invalid={Boolean(errors.time)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#20201D]/20 rounded-sm focus:outline-none focus:border-[#183D32] focus:ring-1 focus:ring-[#183D32] tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-sm font-medium text-[#20201D] mb-1.5"
                  >
                    Demandes particulières
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    placeholder="Allergies alimentaires, table en terrasse, occasion spéciale..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#20201D]/20 rounded-sm focus:outline-none focus:border-[#183D32] focus:ring-1 focus:ring-[#183D32]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-medium rounded-sm bg-[#B83A32] text-[#F7F2E8] hover:bg-[#9E2E27] transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32]"
                  >
                    Confirmer ma réservation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
