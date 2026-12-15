import type { Metadata } from "next";
import LegalPage, {
  ContactDetails,
  type LegalSection,
} from "../components/LegalPage";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Drill Daily collects, uses, shares and protects personal information when you register, book a consultation, pay online or join our coaching classes.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | Drill Daily",
    description:
      "How Drill Daily collects, uses, shares and protects your personal information.",
    url: "/privacy-policy",
    type: "website",
  },
};

const operator = CONTACT.legalEntity
  ? `${CONTACT.legalEntity} (“Drill Daily”, “we”, “us” or “our”)`
  : "Drill Daily (“we”, “us”, “our”)";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    content: (
      <>
        <p>
          This Privacy Policy explains how {operator}, based at{" "}
          {CONTACT.address}, Tamil Nadu, India, handles personal
          information when you use the Drill Daily website (drilldaily.com),
          register for a course, book a consultation, pay online or join our
          classes (together, the “Services”). For the purposes of Indian data
          protection law, we are the data fiduciary for the information
          described here.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    heading: "Information we collect",
    content: (
      <>
        <p>
          We collect only what we need to run the Services. Depending on how you
          use Drill Daily, this includes:
        </p>
        <ul>
          <li>
            <strong>Registration details:</strong> first name, last name, email
            address and mobile number, plus the course category, preferred
            classes, class type (one-to-one or group), class mode (online,
            offline or hybrid) and preferred class time you choose, and your
            goal and timeline if you choose to share them.
          </li>
          <li>
            <strong>Consultation booking details:</strong> the email you
            registered with, the contact email and phone number you give for the
            booking, the classes you prefer, your meeting mode (online or
            offline) and the consultation date you select.
          </li>
          <li>
            <strong>Payment details:</strong> the order and payment reference,
            amount, status and date. Your card, UPI and bank details are entered
            on Razorpay’s secure payment window and are not stored by us.
          </li>
          <li>
            <strong>Messages you send us:</strong> anything you share when you
            email or call us.
          </li>
          <li>
            <strong>Technical and security information:</strong> browser type,
            device information, IP address and the result of our bot-protection
            check (Cloudflare Turnstile), used to keep the Services secure and
            to prevent spam and abuse.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    heading: "How we use your information",
    content: (
      <>
        <ul>
          <li>
            To contact you about your registration, usually within 24 hours, and
            to confirm your enrolment
          </li>
          <li>
            To match you with a suitable teacher or consultant and to schedule
            and deliver consultations and classes
          </li>
          <li>To process payments and send confirmations</li>
          <li>To send you emails about your registration, booking and payment</li>
          <li>To answer your questions and give support</li>
          <li>
            To protect the Services against fraud, bots, spam and misuse, and to
            fix errors and improve the Services
          </li>
          <li>To comply with legal obligations</li>
        </ul>
        <p>
          We do not sell your personal information, and we do not show
          third-party advertising in the Services.
        </p>
      </>
    ),
  },
  {
    id: "consent",
    heading: "Your consent",
    content: (
      <p>
        We collect and use your information based on your consent, which you
        give when you tick the consent box and submit a form on our website. You
        can withdraw your consent at any time by contacting us. Withdrawing
        consent does not affect what we did before you withdrew it, and we may
        not be able to continue a service that needs your information.
      </p>
    ),
  },
  {
    id: "children",
    heading: "Children’s privacy",
    content: (
      <>
        <p>
          Many of our students are school students, including students of Class
          X and Class XI. We handle the personal information of anyone under 18
          with extra care.
        </p>
        <ul>
          <li>
            We expect a parent or guardian to register a student under 18, or to
            give consent for the student to use the Services.
          </li>
          <li>
            We only collect information from children that is needed to provide
            consultations and classes. We do not use children’s information for
            tracking, behavioural monitoring or targeted advertising.
          </li>
          <li>
            A parent or guardian can contact us at any time to see, correct or
            delete their child’s information, or to withdraw consent.
          </li>
          <li>
            If you believe a child has given us information without a parent’s
            or guardian’s consent, please contact us and we will delete it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "Who we share information with",
    content: (
      <>
        <p>
          We share information only with people and service providers who help
          us run Drill Daily, and only as needed for their service. They act on
          our instructions and must protect the information:
        </p>
        <ul>
          <li>
            <strong>Our teachers and consultants:</strong> so they can prepare
            for and deliver your consultation or class.
          </li>
          <li>
            <strong>Razorpay:</strong> payment processing.
          </li>
          <li>
            <strong>Resend:</strong> sending confirmation and notification
            emails.
          </li>
          <li>
            <strong>Cloudflare:</strong> bot protection and security checks on
            our forms.
          </li>
          <li>
            <strong>Our hosting and database providers:</strong> running the
            website and storing registration, booking and payment records.
          </li>
          <li>
            <strong>Google Maps:</strong> shown on our Contact page. Google may
            collect information when the map loads, under its own privacy
            policy.
          </li>
        </ul>
        <p>
          We may also disclose information if required by law, a court order or
          a government authority, or to protect the rights, safety and security
          of our users, the public or the Services. If our business is ever
          merged or transferred, your information may move to the new owner,
          who must continue to protect it under this policy.
        </p>
        <p>
          Our admission process for coaching classes refers you to the DD Test
          on 2212.co.in. That is a separate website with its own terms and
          privacy policy, and we do not control what it collects.
        </p>
      </>
    ),
  },
  {
    id: "storage",
    heading: "Where your information is stored",
    content: (
      <p>
        Our service providers may store and process information on servers
        located outside India. By using the Services, you understand that your
        information may be transferred to and processed in those locations, and
        we take reasonable steps to make sure it stays protected.
      </p>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies and similar technologies",
    content: (
      <p>
        We use only the cookies and browser storage that the Services need to
        work and to run security checks. We do not use advertising cookies.
        Third-party services such as Razorpay, Cloudflare Turnstile and Google
        Maps may set their own cookies when you use them. You can clear or block
        cookies in your browser settings, but parts of the Services, such as
        payments and forms, may then stop working.
      </p>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep information",
    content: (
      <>
        <ul>
          <li>
            Registration details and enquiries: for as long as needed to respond
            to you, provide your classes and keep records of our communication
            with you.
          </li>
          <li>
            Consultation booking records: for as long as needed to deliver the
            consultation and for our records.
          </li>
          <li>
            Payment records: for as long as needed for accounting, tax and legal
            requirements.
          </li>
        </ul>
        <p>When information is no longer needed, we delete it or make it anonymous.</p>
      </>
    ),
  },
  {
    id: "your-rights",
    heading: "Your choices and rights",
    content: (
      <>
        <p>
          You (or a parent or guardian, for a child) may ask us to:
        </p>
        <ul>
          <li>Tell you what personal information we hold and how it is used</li>
          <li>Correct information that is wrong or incomplete</li>
          <li>
            Delete your personal information, except information we must keep by
            law, such as payment records
          </li>
          <li>Withdraw your consent for any use that relies on consent</li>
          <li>Raise a grievance about how your information is handled</li>
        </ul>
        <p>
          To make a request, email or call us using the details in the contact
          section below. We may need to confirm your identity first, and we
          will respond within a reasonable time.
        </p>
      </>
    ),
  },
  {
    id: "security",
    heading: "Security",
    content: (
      <p>
        We use reasonable technical and organisational safeguards to protect
        personal information, including encrypted connections (HTTPS), access
        controls, bot protection on forms, and payment handling through a
        trusted payment partner. No system is completely secure, so we cannot
        guarantee absolute security. Please contact us straight away if you
        suspect your information has been misused.
      </p>
    ),
  },
  {
    id: "third-party-links",
    heading: "Third-party links",
    content: (
      <p>
        The Services may link to other websites and pages, such as our LinkedIn,
        Instagram and Facebook pages, the DD Test on 2212.co.in and Razorpay’s
        payment window. We are not responsible for the privacy practices of
        those sites, so please read their policies.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this Privacy Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. We will change the
        “Last updated” date at the top of this page and, for significant
        changes, may also tell you on the website or by email. By continuing to
        use the Services after a change takes effect, you accept the updated
        policy.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Grievance and contact",
    content: (
      <>
        <p>
          If you have any question, request or complaint about this Privacy
          Policy or about your personal information, contact us by email at{" "}
          <a href={CONTACT.emailHref}>{CONTACT.email}</a> or by phone at{" "}
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>. We will acknowledge
          your message and respond within a reasonable time.
        </p>
        <ContactDetails />
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="11 December 2026"
      intro="Your privacy, and especially the privacy of students, matters to us. This policy explains what information Drill Daily collects, why we collect it, who we share it with and what choices you have. If a student under 18 uses Drill Daily, we ask that a parent or guardian reads this policy too."
      sections={sections}
    />
  );
}