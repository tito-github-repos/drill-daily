import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, {
  Callout,
  ContactDetails,
  type LegalSection,
} from "../components/LegalPage";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms for registering with Drill Daily, booking consultations and joining coaching classes, including fees, payments and our refund policy.",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: "Terms & Conditions | Drill Daily",
    description:
      "Terms for registering, booking consultations and joining Drill Daily classes, including fees and refunds.",
    url: "/terms-and-conditions",
    type: "website",
  },
};

const operator = CONTACT.legalEntity
  ? `${CONTACT.legalEntity} (“Drill Daily”, “we”, “us” or “our”)`
  : "Drill Daily (“we”, “us”, “our”)";

const sections: LegalSection[] = [
  {
    id: "acceptance",
    heading: "Acceptance of these Terms",
    content: (
      <>
        <p>
          These Terms & Conditions (“Terms”) govern your access to and use of
          the Drill Daily website (drilldaily.com) and our consultations,
          classes and related services (together, the “Services”). The Services
          are operated by {operator}, Chennai, India.
        </p>
        <p>
          By registering, booking, making a payment or otherwise using the
          Services, you confirm that you have read, understood and agreed to
          these Terms and our <Link href="/privacy-policy">Privacy Policy</Link>.
          If you do not agree, please do not use the Services.
        </p>
      </>
    ),
  },
  {
    id: "services",
    heading: "About the Services",
    content: (
      <>
        <p>Depending on what is available at the time, the Services include:</p>
        <ul>
          <li>
            A career counselling consultation, followed by training sessions
            with subject matter experts, for government service exams, higher
            education entrance exams and abroad education exams
          </li>
          <li>
            One-to-one classes and group classes of up to 20 students, online,
            offline or hybrid
          </li>
          <li>Coaching classes for Class X and Class XI</li>
        </ul>
        <p>
          The details of each service, such as its timetable, class rules,
          admission dates and fees, are shown on the relevant page of our
          website and apply to that service. We may add, change, suspend or
          remove any feature at any time.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    heading: "Eligibility and students under 18",
    content: (
      <>
        <p>
          If the student is under 18, they may use the Services only with the
          knowledge, consent and supervision of a parent or legal guardian. A
          parent or guardian who registers a student, or allows a student to use
          the Services, accepts these Terms on the student’s behalf and is
          responsible for the student’s use of the Services.
        </p>
        <p>
          Payments must be made by an adult, or with an adult’s permission,
          using a payment method they are entitled to use.
        </p>
      </>
    ),
  },
  {
    id: "registration",
    heading: "Registration",
    content: (
      <>
        <p>
          You must give accurate and complete information when you register or
          book, and keep it up to date. We may cancel a registration or booking
          that contains false information.
        </p>
        <p>
          Submitting the registration form does not guarantee admission. Our
          team will contact you, usually within 24 hours, to confirm your
          enrolment.
        </p>
      </>
    ),
  },
  {
    id: "consultation",
    heading: "Consultation bookings",
    content: (
      <>
        <ul>
          <li>
            To book a consultation you must first register. You then choose a
            course category, your preferred classes, a meeting mode (online or
            offline) and an available date, and pay the consulting fee shown.
          </li>
          <li>
            A date you select is held for you for a limited time while your
            payment is pending. A booking is confirmed only after your payment
            is received.
          </li>
          <li>
            Each date can be booked by one student. If another student’s payment
            is confirmed for the same date before yours, your booking cannot be
            confirmed and your payment is refunded to the original payment
            method.
          </li>
          <li>
            We will send a confirmation to the contact email you give at
            booking.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "coaching",
    heading: "Coaching classes and admission",
    content: (
      <>
        <ul>
          <li>
            Admission to coaching classes follows the steps on the class page.
            This includes qualifying the DD Test, which is taken on 2212.co.in,
            and paying the fees before the admission closing date shown.
          </li>
          <li>
            Seats are limited and are given on a first come, first served basis.
          </li>
          <li>
            The schedule and policies on each coaching page form part of these
            Terms. For example, classes are recorded, classes are not repeated,
            and there is no compensation class if a teacher cannot take a class.
          </li>
          <li>
            We may change a timetable, teacher or batch when needed, and will
            tell you through the contact details you gave us.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "payments",
    heading: "Fees and payments",
    content: (
      <>
        <ul>
          <li>
            Fees are in Indian Rupees (INR) and are shown on the website or
            confirmed to you before you pay. We may change fees for future
            bookings, and a change does not affect a payment you have already
            made.
          </li>
          <li>
            Payments are processed securely by our payment partner, Razorpay. We
            do not see or store your full card, UPI or bank details.
          </li>
          <li>
            Your booking or admission is confirmed only after we receive your
            payment.
          </li>
          <li>
            If a payment is debited but your booking or admission is not
            confirmed, contact us with your payment details and we will look
            into it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "no-refund",
    heading: "Refund policy",
    content: (
      <>
        <Callout>All payments to Drill Daily are final and non-refundable.</Callout>
        <p>
          This applies to consultation fees and to coaching and class fees,
          including when you miss a session, change your mind or stop attending.
          The only exceptions are:
        </p>
        <ul>
          <li>where a refund is required by applicable law;</li>
          <li>
            where your consultation booking cannot be confirmed because the
            selected date was taken before your payment was completed, in which
            case the payment is refunded to the original payment method; and
          </li>
          <li>
            where we agree otherwise in writing, for example for a duplicate
            payment or a payment made in error.
          </li>
        </ul>
        <p>
          If you have any problem with a payment, a booking or a class, contact
          us by email at <a href={CONTACT.emailHref}>{CONTACT.email}</a> or by
          phone at <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>. Include your
          name, registered phone number and payment reference so we can look
          into it quickly.
        </p>
      </>
    ),
  },
  {
    id: "content",
    heading: "Classes, recordings and intellectual property",
    content: (
      <>
        <p>
          All content on the Services, including class materials, recordings,
          questions, designs, logos, text and graphics, belongs to Drill Daily
          or its teachers and licensors and is protected by copyright and other
          laws.
        </p>
        <p>
          Subject to these Terms, and for as long as you have valid access, we
          grant you a limited, personal, non-exclusive, non-transferable and
          revocable licence to use the content for your own, or your child’s,
          non-commercial learning.
        </p>
        <ul>
          <li>
            You may not copy, record, resell, redistribute, publish or share our
            classes, recordings, notes or other materials with anyone else, or
            upload them to any other website, group, app or storage service.
          </li>
          <li>
            You may not use our content to build a competing product, or to
            train or feed any automated system, without our written permission.
          </li>
          <li>
            Schools, tuition centres and institutions that want to use our
            content must contact us for permission first.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    content: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>
            Behave in a disrespectful, abusive or disruptive way towards
            teachers, consultants or other students
          </li>
          <li>
            Use bots, scripts or automated tools to submit forms or otherwise
            use the Services
          </li>
          <li>
            Attempt to hack, probe, disrupt, overload or bypass the security or
            access controls of the Services, including our bot protection and
            payment checks
          </li>
          <li>Access or try to access another person’s data</li>
          <li>
            Submit false, misleading or abusive information, or use our forms to
            send spam
          </li>
          <li>Use the Services for any unlawful purpose</li>
        </ul>
      </>
    ),
  },
  {
    id: "results",
    heading: "No guarantee of results",
    content: (
      <p>
        We give guidance and coaching to help you prepare, but individual
        results vary with age, effort, regularity of practice and other factors.
        We do not promise any particular improvement in marks, exam results,
        ranks, admissions, scholarships or jobs. The Services are an educational
        aid and not a substitute for school or professional advice.
      </p>
    ),
  },
  {
    id: "third-parties",
    heading: "Third-party services and links",
    content: (
      <p>
        The Services rely on third-party providers such as Razorpay (payments),
        Cloudflare (security checks), Resend (emails) and Google (maps). The DD
        Test is taken on 2212.co.in, which has its own terms and privacy policy.
        Your use of those services is also governed by their own terms and
        policies, and we are not responsible for them. The Services may also
        link to other websites or social media pages that we do not control.
      </p>
    ),
  },
  {
    id: "availability",
    heading: "Availability and changes to the Services",
    content: (
      <p>
        We try to keep the Services available and accurate, but we do not
        promise that they will be uninterrupted, error-free or free of delays.
        There may be downtime for maintenance, updates or reasons beyond our
        control. Information on the website may occasionally contain mistakes.
        If you find one, please tell us and we will review it.
      </p>
    ),
  },
  {
    id: "warranties",
    heading: "Disclaimer of warranties",
    content: (
      <p>
        To the fullest extent permitted by law, the Services are provided on an
        “as is” and “as available” basis, without warranties of any kind,
        whether express or implied, including warranties of merchantability,
        fitness for a particular purpose and non-infringement.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    content: (
      <>
        <p>
          To the fullest extent permitted by law, we will not be liable for any
          indirect, incidental, special, consequential or punitive loss or
          damage, or for any loss of data, profits or opportunity, arising out
          of or in connection with your use of (or inability to use) the
          Services, including problems outside our control such as internet or
          power failures.
        </p>
        <p>
          Our total liability to you for any claim relating to the Services will
          not exceed the amount you paid us for the service the claim relates
          to. Nothing in these Terms limits any liability that cannot be limited
          under applicable law.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    heading: "Indemnity",
    content: (
      <p>
        You agree to compensate us for any loss, claim or expense, including
        reasonable legal fees, that arises from your breach of these Terms, your
        misuse of the Services, or your violation of any law or third-party
        right.
      </p>
    ),
  },
  {
    id: "termination",
    heading: "Suspension and termination",
    content: (
      <p>
        You may stop using the Services at any time. We may suspend or end your
        access, with or without notice, if you breach these Terms or if we are
        required to do so by law. When access ends, your right to use the
        Services ends, subject to applicable law. Sections that by their nature
        should continue, including intellectual property, disclaimers,
        limitation of liability and governing law, will continue to apply.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to these Terms",
    content: (
      <p>
        We may update these Terms from time to time. We will change the “Last
        updated” date at the top of this page and, for significant changes, may
        also tell you on the website or by email. By continuing to use the
        Services after a change takes effect, you accept the updated Terms.
      </p>
    ),
  },
  {
    id: "law",
    heading: "Governing law and jurisdiction",
    content: (
      <p>
        These Terms are governed by the laws of India. Subject to applicable
        law, the courts at Chennai, Tamil Nadu, will have exclusive jurisdiction
        over any dispute arising out of or relating to these Terms or the
        Services. We encourage you to contact us first so we can try to resolve
        any concern informally.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Grievances and contact",
    content: (
      <>
        <p>
          If you have a question, complaint or feedback about these Terms or the
          Services, contact us using the details below. We will acknowledge and
          respond within a reasonable time.
        </p>
        <ContactDetails />
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="11 December 2026"
      intro="Please read these Terms & Conditions carefully before you register, book a consultation or join a class with Drill Daily. They explain how our services work, what you can expect from us and what we expect from you. If a student under 18 uses Drill Daily, we ask that a parent or guardian reads these Terms together with the student."
      sections={sections}
    />
  );
}