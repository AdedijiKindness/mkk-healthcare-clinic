import { useState } from 'react'
import { useScrollReveal } from './useScrollReveal.js'
import { ArrowRight } from 'lucide-react'
import {
  LuActivity,
  LuDroplets,
  LuEye,
  LuGraduationCap,
  LuHandHeart,
  LuHeartHandshake,
  LuLeaf,
  LuMail,
  LuMapPin,
  LuMessageCircle,
  LuPhone,
  LuShieldPlus,
  LuUsers,
  LuWind,
} from 'react-icons/lu'
import './index.css'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Why us', href: '#why-choose' },
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

function BrandMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect width="22" height="22" rx="5" fill="#2F7A4B" />
      <path d="M7 16V8.25L11 5.75L15 8.25V16" stroke="#F7F5EF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.9 16V10.5H13.1V16" stroke="#F7F5EF" strokeWidth="2" strokeLinejoin="round" />
      <path d="M7 12H15" stroke="#D98E2B" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function HeroLeaf() {
  return (
    <svg className="h-[0.72em] w-[0.72em] shrink-0 -rotate-12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.8 3.2C13.7 3.7 8.1 6.1 5.3 9.9c-2.5 3.4-1.8 7.4 1.1 9.2 2.9 1.8 7.2.4 9.6-3.2 2.8-4.2 4.1-8.5 4.8-12.7Z" fill="#D98E2B" />
      <path d="M5.1 20.1c2.2-5.2 6.2-9.2 12.4-12.3" stroke="#F7F5EF" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  )
}

const heroContent = {
  eyebrow: 'Naturopathic & integrative care · Ibadan',
  titleLine1: 'Science-based Natural',
  titleLine2: 'Integrative Healthcare',
  lead:
    'Certified naturopathic doctors delivering science-based, patient-centred care that treats the root cause, not just the symptoms. Online and physical consultations available.',
  primaryCta: { label: 'Book a Consultation', href: '#consultation' },
  secondaryCta: { label: 'Our Services', href: '#services' },
  image: {
    src: '/mkk-building-u.jpeg',
    alt: 'MKK Naturopathic and General Health Clinic building',
  },
}

const aboutLabImage = {
  src: '/about-lab-diagnostics.jpg',
  alt: 'MKK clinic staff using a laboratory microscope for diagnostic analysis',
}

const trustFigures = [
  { value: '98%', label: ['Patient', 'Satisfaction'] },
  { value: '200+', label: ['Lab Tests', 'Per Month'] },
  { value: '50+', label: ['Consultations', 'Per Week'] },
  { value: '100%', label: ['Registered &', 'Licensed'] },
]

const whyChooseReasons = [
  'Certified Naturopathic Doctors and Integrative Healthcare Practitioners.',
  'Local and international professional training.',
  'Science-based natural and integrative healthcare approaches.',
  'Holistic and patient-centred healthcare philosophy.',
  'Focus on understanding underlying health factors, not just managing symptoms.',
  'Individualised healthcare support and wellness guidance.',
  'Commitment to professional service, health education and patient well-being.',
]

const clinicContact = {
  legalName: 'MKK Naturopathic & General Health Clinic Ltd',
  website: {
    label: 'Website',
    display: 'www.mkknaturalhealthcare.com',
    href: 'https://www.mkknaturalhealthcare.com',
  },
  phone: {
    label: 'Telephone / WhatsApp',
    display: '07014519500',
    href: 'tel:+2347014519500',
    whatsappHref: 'https://wa.me/2347014519500',
  },
  emails: [
    {
      display: 'info@mkknaturalmedicine.com',
      href: 'mailto:info@mkknaturalmedicine.com',
    },
    {
      display: 'mkkacademy1@gmail.com',
      href: 'mailto:mkkacademy1@gmail.com',
    },
  ],
  primaryEmail: 'info@mkknaturalmedicine.com',
  address: {
    label: 'Address',
    display:
      'MKK Multipurpose Buildings, Atere, Agara Odo Eja, Second Mosque Area, Akala Express Road, New Garage Area, Ibadan, Oyo State, Nigeria.',
  },
  introTitle: 'Your health, our priority.',
  introBody:
    'For enquiries and online or physical consultations, please WhatsApp or call us. We look forward to serving you.',
  consultationsNote: 'Online and physical consultations available.',
  academy: {
    body:
      'We also provide opportunities for professional development through MKK Multipurpose Professional Academy (MPA), a government-registered professional training institution recognised by NGHPA and CDPA.',
    certificateNote:
      'MPA certificate: opportunities for travel abroad and employment.',
    studyUrl: 'https://www.mkkacademy.com',
    studyLabel: 'www.mkkacademy.com',
  },
}

const footerTagline = 'Start with a proper diagnosis. Look after the whole person.'

const footerLegalLinks = [
  { label: 'Privacy policy', href: '#' },
  { label: 'Terms of use', href: '#' },
  { label: 'Contact us', href: '#contact' },
]

const footerSocial = [
  { label: 'WhatsApp', href: clinicContact.phone.whatsappHref, Icon: LuMessageCircle },
  { label: 'Email', href: clinicContact.emails[0].href, Icon: LuMail },
]

const clinicDirector = {
  role: 'Clinic director',
  name: 'Dr. Mayowa Oluwafemi Kilanko MKK',
  bio:
    'An accomplished polymath and multidisciplinary professional, a Certified Naturopathic Doctor and Integrative Healthcare Practitioner, Public Health Practitioner, and Mental Health Therapist. Academically and professionally trained in Nigeria and abroad, with expertise in Real Estate. President of the Natural and General Healthcare Practitioners Association of Nigeria (NGHPA), a member of the Nigerian Council of Physicians of Natural Medicine (NCPNM), and M.APCIMP. An instructor, mentor, and author.',
  image: '/president.png',
  imageAlt: 'Dr. Mayowa Oluwafemi Kilanko MKK, Clinic Director',
}

const teamMembers = [
  {
    id: 'ceo-director',
    department: 'CEO & Director',
    name: clinicDirector.name,
    credentials:
      'Certified Naturopathic Doctor and Integrative Healthcare Practitioner. Public Health Practitioner.',
    image: '/president.png',
    imageAlt: 'Dr. Mayowa Oluwafemi Kilanko MKK, CEO and Director of MKK Clinic',
    links: [
      { label: 'WhatsApp', href: clinicContact.phone.whatsappHref, Icon: LuMessageCircle },
      { label: 'Call', href: clinicContact.phone.href, Icon: LuPhone },
      { label: 'Email', href: clinicContact.emails[0].href, Icon: LuMail },
    ],
  },
  {
    id: 'clinic-manager',
    department: 'Clinic Manager',
    name: 'Olamide Shulamitte M.',
    credentials: 'Certified Naturopathic Fertility Specialist.',
    image: '/registrar.png',
    imageAlt: 'Olamide Shulamitte M., Clinic Manager at MKK Clinic',
    links: [
      { label: 'WhatsApp', href: clinicContact.phone.whatsappHref, Icon: LuMessageCircle },
      { label: 'Call', href: clinicContact.phone.href, Icon: LuPhone },
      { label: 'Email', href: clinicContact.emails[0].href, Icon: LuMail },
    ],
  },
]

const healthcareServices = [
  {
    title: 'Eye Care Services',
    description: 'Support for vision-related concerns with integrative assessment and follow-up care.',
    Icon: LuEye,
  },
  {
    title: 'Fertility Support',
    description: 'Patient-centred guidance for couples exploring natural and integrative fertility care.',
    Icon: LuHeartHandshake,
  },
  {
    title: 'Fibroid & Infection Care',
    description: 'Holistic plans that look at underlying factors alongside conventional findings.',
    Icon: LuActivity,
  },
  {
    title: 'Diabetes & Hypertension Care',
    description: 'Lifestyle, nutrition, and monitoring support for long-term metabolic health.',
    Icon: LuDroplets,
  },
  {
    title: 'Ulcer & Respiratory Disorders Care',
    description: 'Care paths that address digestive and breathing concerns as part of whole-person health.',
    Icon: LuWind,
  },
  {
    title: 'Natural Cancer Support Care',
    description: 'Integrative support alongside medical treatment—placeholder until client confirms scope.',
    Icon: LuShieldPlus,
  },
  {
    title: 'Pain Care & Therapeutic Massage',
    description: 'Hands-on relief and recovery planning for muscular and chronic pain.',
    Icon: LuHandHeart,
  },
  {
    title: 'General Health & Wellness Support',
    description: 'Preventive check-ins, wellness coaching, and everyday health maintenance.',
    Icon: LuLeaf,
  },
]

function WhyChooseUs() {
  return (
    <section
      id="why-choose"
      className="why-choose"
      aria-labelledby="why-choose-heading"
    >
      <div className="why-choose-panel" data-aos="fade-up">
        <h2 id="why-choose-heading" className="why-choose-heading type-title">
          Why choose MKK Clinic?
        </h2>
        <ol className="why-choose-list">
          {whyChooseReasons.map((reason, index) => (
            <li
              key={reason}
              className="why-choose-item"
              data-aos="fade-up"
              data-aos-delay={80 + index * 50}
            >
              <span className="why-choose-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="why-choose-item-copy type-body-sm">{reason}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const additionalBenefitCopy =
  'MPA certificate + UK university-accredited and global CPD-certified qualifications, enhancing local and international employment opportunities.'

function AboutDirector() {
  return (
    <section
      id="director"
      className="director-section"
      aria-labelledby="director-heading"
    >
      <div className="director-layout">
        <figure className="director-photo-wrap" data-aos="zoom-in">
          <img
            src={clinicDirector.image}
            alt={clinicDirector.imageAlt}
            className="director-photo"
            width={400}
            height={480}
            loading="lazy"
          />
        </figure>
        <div className="director-copy" data-aos="fade-up" data-aos-delay="80">
          <p className="type-overline text-herbal">{clinicDirector.role}</p>
          <h2 id="director-heading" className="director-name type-title">
            {clinicDirector.name}
          </h2>
          <p className="director-bio type-body measure text-ink-muted">{clinicDirector.bio}</p>
        </div>
      </div>
    </section>
  )
}

function MeetOurTeam() {
  return (
    <section
      id="team"
      className="team-section"
      aria-labelledby="team-heading"
    >
      <header className="team-intro" data-aos="fade-up">
        <div className="team-intro-badge" aria-hidden="true">
          <LuUsers className="team-intro-badge-icon" strokeWidth={1.75} />
        </div>
        <h2 id="team-heading" className="team-intro-title type-title">
          Meet our team
        </h2>
        <p className="team-intro-lead type-body measure mx-auto text-ink-muted">
          Leadership committed to science-based naturopathic care, proper diagnosis, and patient
          well-being at MKK Clinic.
        </p>
      </header>

      <ul className="team-grid team-grid--duo">
        {teamMembers.map((member, index) => (
          <li
            key={member.id}
            className="team-card"
            data-aos="fade-up"
            data-aos-delay={100 + index * 70}
          >
            <figure className="team-card-figure">
              <img
                src={member.image}
                alt={member.imageAlt}
                className="team-card-photo"
                width={112}
                height={112}
                loading="lazy"
              />
              <figcaption className="sr-only">
                {member.department}: {member.name}. {member.credentials}
              </figcaption>
            </figure>
            <div className="team-card-body">
              <p className="team-card-department type-overline">{member.department}</p>
              <h3 className="team-card-name">{member.name}</h3>
              <p className="team-card-role type-body-sm">{member.credentials}</p>
              <div className="team-card-links" role="list" aria-label={`Contact ${member.name}`}>
                {member.links.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    className="team-card-link press-scale"
                    role="listitem"
                    aria-label={`${label} ${member.name}`}
                  >
                    <Icon className="team-card-link-icon" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function FooterBrandMark() {
  return (
    <svg
      className="footer-brand-mark"
      width="88"
      height="88"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
    >
      <rect width="22" height="22" rx="5" fill="#2F7A4B" />
      <path
        d="M7 16V8.25L11 5.75L15 8.25V16"
        stroke="#F7F5EF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8.9 16V10.5H13.1V16" stroke="#F7F5EF" strokeWidth="2" strokeLinejoin="round" />
      <path d="M7 12H15" stroke="#D98E2B" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function SiteFooter() {
  const [footerConcern, setFooterConcern] = useState('')
  const year = new Date().getFullYear()

  function handleFooterConcernSubmit(event) {
    event.preventDefault()
    const note = footerConcern.trim()
    if (!note) {
      return
    }
    const message = encodeURIComponent(`Hello MKK Clinic,\n\n${note}`)
    window.open(`${clinicContact.phone.whatsappHref}?text=${message}`, '_blank', 'noopener,noreferrer')
    setFooterConcern('')
  }

  return (
    <footer className="site-footer" aria-labelledby="footer-tagline">
      <div className="site-footer-shell">
        <div className="site-footer-top">
          <div className="site-footer-col">
            <p className="site-footer-label">What&apos;s bothering you?</p>
            <p className="site-footer-concern-hint">Send a short note about your symptoms or question.</p>
            <form className="site-footer-concern-form" onSubmit={handleFooterConcernSubmit}>
              <label className="sr-only" htmlFor="footer-concern">
                Short message about your health concern
              </label>
              <textarea
                id="footer-concern"
                name="concern"
                className="site-footer-concern-input"
                placeholder="e.g. I've had headaches for two weeks, or I'd like help with fertility"
                rows={3}
                value={footerConcern}
                onChange={(event) => setFooterConcern(event.target.value)}
              />
              <button
                type="submit"
                className="site-footer-concern-submit press-scale"
                aria-label="Send your note on WhatsApp"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-label">Contact us</p>
            <p className="site-footer-line">
              {clinicContact.phone.href ? (
                <a href={clinicContact.phone.href} className="site-footer-link">
                  {clinicContact.phone.display}
                </a>
              ) : (
                <span>{clinicContact.phone.display}</span>
              )}
            </p>
            {clinicContact.emails.map((email) => (
              <p key={email.href} className="site-footer-line">
                <a href={email.href} className="site-footer-link">
                  {email.display}
                </a>
              </p>
            ))}
          </div>

          <div className="site-footer-col">
            <p className="site-footer-label">Address</p>
            <p className="site-footer-address-title">{clinicContact.legalName}</p>
            <p className="site-footer-line">{clinicContact.address.display}</p>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-label">Follow us</p>
            <ul className="site-footer-social">
              {footerSocial.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} className="site-footer-social-link press-scale" aria-label={label}>
                    <Icon className="site-footer-social-icon" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer-brand-row" data-aos="fade" data-aos-duration="480">
          <p id="footer-tagline" className="site-footer-tagline type-display">
            {footerTagline}
          </p>
          <FooterBrandMark />
        </div>

        <div className="site-footer-legal">
          <ul className="site-footer-legal-links">
            {footerLegalLinks.map((link, index) => (
              <li key={link.label} className="site-footer-legal-item">
                {index > 0 ? (
                  <span className="site-footer-legal-sep" aria-hidden="true">
                    |
                  </span>
                ) : null}
                <a href={link.href} className="site-footer-legal-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="site-footer-copyright">
            © {year} MKK Naturopathic &amp; General Health Clinic Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

function ContactSection() {
  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const firstName = String(data.get('firstName') ?? '').trim()
    const lastName = String(data.get('lastName') ?? '').trim()
    const reach = String(data.get('contact') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = encodeURIComponent(
      `MKK Clinic enquiry from ${firstName} ${lastName}`.trim(),
    )
    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\nEmail or phone: ${reach}\n\n${message}`,
    )
    window.location.href = `mailto:${clinicContact.primaryEmail}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-page-title">
      <header className="contact-hero" data-aos="fade-up">
        <nav className="contact-crumb" aria-label="Breadcrumb">
          <ol className="contact-crumb-list">
            <li className="contact-crumb-item">
              <a href="#home" className="contact-crumb-link">
                Home
              </a>
            </li>
            <li className="contact-crumb-item" aria-current="page">
              Contact us
            </li>
          </ol>
        </nav>
        <h2 id="contact-page-title" className="contact-hero-title type-title">
          Contact us
        </h2>
        <p className="contact-hero-org type-body-sm">{clinicContact.legalName}</p>
      </header>

      <div className="contact-body">
        <div className="contact-layout">
          <div className="contact-info" data-aos="fade-up" data-aos-delay="60">
            <h3 className="contact-info-title type-title">{clinicContact.introTitle}</h3>
            <p className="contact-info-lead type-body-sm text-ink-muted">{clinicContact.introBody}</p>
            <p className="contact-info-note type-body-sm text-ink-muted">
              {clinicContact.consultationsNote}
            </p>

            <ul className="contact-channel-list">
              <li className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true">
                  <LuPhone className="contact-channel-glyph" strokeWidth={2} />
                </span>
                <div className="contact-channel-copy">
                  <span className="contact-channel-label">{clinicContact.phone.label}</span>
                  <a href={clinicContact.phone.href} className="contact-channel-value">
                    {clinicContact.phone.display}
                  </a>
                  <a
                    href={clinicContact.phone.whatsappHref}
                    className="contact-channel-inline-action type-ui"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </li>
              <li className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true">
                  <LuMail className="contact-channel-glyph" strokeWidth={2} />
                </span>
                <div className="contact-channel-copy">
                  <span className="contact-channel-label">Email</span>
                  {clinicContact.emails.map((email) => (
                    <a key={email.href} href={email.href} className="contact-channel-value">
                      {email.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true">
                  <LuLeaf className="contact-channel-glyph" strokeWidth={2} />
                </span>
                <div className="contact-channel-copy">
                  <span className="contact-channel-label">{clinicContact.website.label}</span>
                  <a
                    href={clinicContact.website.href}
                    className="contact-channel-value"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {clinicContact.website.display}
                  </a>
                </div>
              </li>
              <li className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true">
                  <LuMapPin className="contact-channel-glyph" strokeWidth={2} />
                </span>
                <div className="contact-channel-copy">
                  <span className="contact-channel-label">{clinicContact.address.label}</span>
                  <p className="contact-channel-value">{clinicContact.address.display}</p>
                </div>
              </li>
            </ul>

            <div className="contact-academy type-body-sm">
              <p className="contact-academy-body text-ink-muted">{clinicContact.academy.body}</p>
              <p className="contact-academy-body mt-4 font-medium text-ink">
                {clinicContact.academy.certificateNote}
              </p>
              <p className="contact-academy-body mt-4 text-ink-muted">
                To study, visit{' '}
                <a
                  href={clinicContact.academy.studyUrl}
                  className="contact-channel-value"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {clinicContact.academy.studyLabel}
                </a>
              </p>
            </div>
          </div>

          <div id="consultation" className="contact-form-panel">
            <h3 className="contact-form-title type-title">Send message</h3>
            <p className="contact-form-lead type-body-sm text-ink-muted">
              Fill in your details and message, then send—your email app will open addressed to{' '}
              <a href={`mailto:${clinicContact.primaryEmail}`} className="contact-inline-mail">
                {clinicContact.primaryEmail}
              </a>
              .
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label className="contact-label type-ui" htmlFor="contact-first-name">
                    First name
                  </label>
                  <input
                    id="contact-first-name"
                    name="firstName"
                    type="text"
                    className="contact-input"
                    autoComplete="given-name"
                    required
                  />
                </div>
                <div className="contact-field">
                  <label className="contact-label type-ui" htmlFor="contact-last-name">
                    Last name
                  </label>
                  <input
                    id="contact-last-name"
                    name="lastName"
                    type="text"
                    className="contact-input"
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label className="contact-label type-ui" htmlFor="contact-reach">
                  Email or phone number
                </label>
                <input
                  id="contact-reach"
                  name="contact"
                  type="text"
                  className="contact-input"
                    autoComplete="email"
                  inputMode="text"
                  required
                />
              </div>

              <div className="contact-field">
                <label className="contact-label type-ui" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="contact-textarea"
                  rows={5}
                  placeholder="Write your message here…"
                  required
                />
              </div>

              <button type="submit" className="contact-submit type-ui press-scale">
                Send message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesCatalog() {
  return (
    <ul className="service-card-grid">
      {healthcareServices.map(({ title, description, Icon }, index) => (
        <li
          key={title}
          className="service-card"
          data-aos="fade-up"
          data-aos-delay={60 + index * 55}
        >
          <div className="service-card-icon" aria-hidden="true">
            <Icon className="service-card-icon-glyph" aria-hidden="true" />
          </div>
          <h3 className="service-card-title">{title}</h3>
          <p className="service-card-copy">{description}</p>
          <span className="service-card-gap" aria-hidden="true" />
          <a href="#consultation" className="service-card-cta press-scale">
            Learn more
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useScrollReveal()

  return (
    <div className="min-h-screen bg-page-mist">
      <header className="site-header w-full">
        <nav className="mx-auto flex h-16 w-full max-w-[1440px] items-center px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <a href="#home" className="site-header-brand-link" aria-label="MKK Naturopathic and General Health Clinic home">
            <BrandMark />
            <span className="site-header-brand">
              MKK NATUROPATHIC &amp; GENERAL HEALTH CLINIC
            </span>
          </a>

          <div className="hidden flex-1 items-center justify-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="type-ui text-ink transition-colors hover:text-herbal"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="ml-auto hidden md:flex">
            <a
              href="#consultation"
              className="press-scale type-ui rounded-full bg-herbal px-4 py-2.5 font-semibold text-white shadow-[0_1px_2px_rgba(24,28,25,0.06)] transition-colors hover:bg-herbal-dark"
            >
              Book a Consultation
            </a>
          </div>

          <button
            type="button"
            className="press-scale ml-auto flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M3 6H19M3 11H19M3 16H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-black/[0.06] bg-nav-mist/95 px-4 py-3 backdrop-blur-md md:hidden">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="type-ui py-3 text-base font-medium text-ink"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#consultation"
                className="press-scale type-ui mt-2 rounded-full bg-herbal px-4 py-3 text-center font-semibold text-white"
              >
                Book a Consultation
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-3">
        <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-12">
        <section
          id="home"
          className="hero-stage py-8 sm:py-10 lg:py-12"
          aria-labelledby="hero-heading"
        >
          <div className="hero-stage-inner lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-x-14 lg:gap-y-10 xl:gap-x-20">
            <header className="hero-copy">
              <p className="hero-eyebrow type-overline rise max-w-[42rem] text-herbal">
                {heroContent.eyebrow}
              </p>
              <h1
                id="hero-heading"
                className="type-display hero-display rise delay-2 mt-4 max-w-[42rem] text-[clamp(2rem,4.5vw+0.5rem,3.5rem)] text-ink"
              >
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {heroContent.titleLine1}
                  <HeroLeaf />
                </span>
                <span className="mt-2 block text-ink/95 sm:mt-3">&amp; {heroContent.titleLine2}</span>
              </h1>
              <p className="hero-lead type-body slide-in-right delay-3 measure mt-6 text-ink-muted">
                {heroContent.lead}
              </p>
              <div className="hero-actions slide-in-right delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href={heroContent.primaryCta.href}
                  className="hero-cta-primary type-ui press-scale inline-flex min-h-[44px] items-center justify-center rounded-full bg-herbal px-6 py-3 font-semibold text-white shadow-[0_2px_8px_rgba(24,28,25,0.12)]"
                >
                  {heroContent.primaryCta.label}
                  <ArrowRight className="hero-cta-arrow ml-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </a>
                <a
                  href={heroContent.secondaryCta.href}
                  className="hero-cta-secondary hero-btn-glass type-ui press-scale inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-3 font-semibold text-herbal"
                >
                  {heroContent.secondaryCta.label}
                </a>
              </div>
            </header>

            <div className="hero-visual lg:row-span-2 lg:mt-2">
              <figure className="hero-photo reveal-image hero-frame group relative mt-10 overflow-hidden sm:mt-12 lg:mt-0">
                <img
                  src={heroContent.image.src}
                  alt={heroContent.image.alt}
                  className="hero-frame-img h-[min(52vw,280px)] w-full object-cover object-[center_38%] sm:h-[min(42vw,360px)] lg:h-[min(36vw,440px)]"
                  fetchPriority="high"
                />
              </figure>

              <section
                className="hero-trust-strip hero-metrics fade-in delay-5 mt-5 sm:mt-6"
                aria-label="MKK Clinic trust figures"
              >
                <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-0">
                  {trustFigures.map((figure, index) => (
                    <div
                      key={figure.value}
                      className={`hero-metric flex items-center gap-3 px-3 py-1 sm:justify-center sm:px-5 ${
                        index > 0 ? 'sm:border-l sm:border-black/[0.06]' : ''
                      }`}
                    >
                      <dt className="shrink-0 text-[28px] font-semibold leading-none tracking-[-0.05em] text-ink tabular-nums sm:text-[32px]">
                        {figure.value}
                      </dt>
                      <dd className="type-caption max-w-[7rem] sm:max-w-[7.5rem]">
                        {figure.label.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </div>
        </section>

          <section
            id="about"
            className="grid gap-8 border-b border-line/70 py-14 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24"
            aria-labelledby="about-heading"
          >
            <div className="about-lead" data-aos="fade-up">
              <p className="type-overline mb-4 text-herbal">About us</p>
              <h2
                id="about-heading"
                className="type-title max-w-[22rem] text-[clamp(1.75rem,3vw+0.5rem,2.75rem)]"
              >
                Natural Healing, Right Here in Ibadan
              </h2>
              <figure className="about-photo-wrap">
                <img
                  src={aboutLabImage.src}
                  alt={aboutLabImage.alt}
                  className="about-photo"
                  width={720}
                  height={960}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>

            <div className="lg:justify-self-end" data-aos="fade-up" data-aos-delay="90">
              <p className="type-body measure text-ink">
                We are Certified Naturopathic Doctors and Integrative Healthcare Practitioners, Public Health Practitioners, trained locally and internationally, committed to promoting science-based natural health and integrative healthcare approaches.
              </p>
              <p className="type-body-sm measure mt-6 text-ink-muted">
                At MKK Naturopathic & General Health Clinic Ltd, we do not focus merely on treating symptoms. We adopt a holistic, patient-centred approach, seeking to understand and address the underlying factors and root causes contributing to various illnesses, rather than concentrating on symptoms alone. We consider the overall health and well-being of each individual while promoting responsible, evidence-informed healthcare practices. We also promote public health awareness and disease prevention.
              </p>

              <aside
                id="additional-benefit"
                className="about-benefit"
                aria-labelledby="additional-benefit-heading"
                data-aos="fade-up"
                data-aos-delay="140"
              >
                <div className="about-benefit-surface">
                  <div className="about-benefit-head">
                    <span className="about-benefit-mark" aria-hidden="true">
                      <LuGraduationCap className="about-benefit-mark-icon" strokeWidth={2} />
                    </span>
                    <h3 id="additional-benefit-heading" className="about-benefit-title">
                      Additional benefit
                    </h3>
                  </div>
                  <p className="about-benefit-text type-body-sm measure">{additionalBenefitCopy}</p>
                </div>
              </aside>
            </div>
          </section>

          <WhyChooseUs />

          <section
            id="services"
            className="py-14 sm:py-20 lg:py-24"
            aria-labelledby="services-heading"
          >
            <div className="services-intro mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-center sm:justify-between sm:gap-8 lg:mb-14 lg:gap-12">
              <div className="max-w-xl" data-aos="fade-up">
                <h2
                  id="services-heading"
                  className="type-title text-[clamp(1.75rem,3vw+0.5rem,2.75rem)]"
                >
                  Our Healthcare Services
                </h2>
                <p className="type-body measure mt-4 max-w-[36rem] text-ink-muted sm:mt-5">
                  At MKK Clinic, we prioritise proper diagnosis for holistic care and healing. We have modern digital body diagnostic machines and other equipment for clinical analysis and research. Patients may also bring their recent medical test results for assessment and guidance.
                </p>
              </div>
              <a
                href="#consultation"
                className="type-ui press-scale inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-full bg-herbal px-6 py-3 font-semibold text-white shadow-[0_2px_6px_rgba(24,28,25,0.08)] transition-colors hover:bg-herbal-dark sm:w-auto"
                data-aos="fade-up"
                data-aos-delay="70"
              >
                Book a Consultation
                <ArrowRight className="ml-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <ServicesCatalog />
          </section>

          <AboutDirector />

          <MeetOurTeam />

          <ContactSection />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}