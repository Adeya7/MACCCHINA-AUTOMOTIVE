import Link from "next/link";

const sections = [
  {
    title: "1. Who we are",
    content: (
      <>
        <p>
          MACCHINA Automotive is an automotive marketplace designed to connect
          vehicle buyers, sellers and dealerships. It is a product being developed
          under XABBY Technologies.
        </p>
        <p>
          The legal identity, registered address and contact details of the
          operating entity will be published here before the platform begins
          collecting personal information from real users.
        </p>
      </>
    ),
  },
  {
    title: "2. Information we may collect",
    content: (
      <>
        <p>Depending on how you use the platform, we may collect:</p>
        <ul>
          <li>
            <strong>Account information:</strong> name, email address, telephone
            number, password credentials handled through our authentication
            service, and dealership details.
          </li>
          <li>
            <strong>Vehicle information:</strong> vehicle descriptions,
            registration details where provided, photographs, specifications,
            pricing and related documents.
          </li>
          <li>
            <strong>Enquiry information:</strong> contact details and messages
            submitted when you contact a seller or request information.
          </li>
          <li>
            <strong>Appointment information:</strong> information you submit when
            requesting a viewing or meeting.
          </li>
          <li>
            <strong>Technical information:</strong> information such as browser
            type, device information, usage data and technical logs, where
            collected by the platform or its service providers.
          </li>
        </ul>
        <p>
          We intend to limit collection to information reasonably necessary for
          the relevant service.
        </p>
      </>
    ),
  },
  {
    title: "3. Why we use your information",
    content: (
      <>
        <p>We may process personal information for purposes such as:</p>
        <ul>
          <li>Creating and managing accounts.</li>
          <li>Operating dealership workspaces and vehicle listings.</li>
          <li>Connecting buyers with vehicle sellers.</li>
          <li>Responding to enquiries and managing appointments.</li>
          <li>Maintaining platform security and preventing abuse.</li>
          <li>Improving platform functionality and reliability.</li>
          <li>Meeting legal and regulatory obligations.</li>
          <li>
            Sending optional promotional communications where appropriately
            authorised.
          </li>
        </ul>
        <p>
          Processing will be based on an applicable lawful basis under the
          relevant data protection laws, which may include consent, contractual
          necessity, legal obligations or other lawful grounds.
        </p>
      </>
    ),
  },
  {
    title: "4. How we share information",
    content: (
      <>
        <p>
          We do not intend to make personal contact information publicly
          accessible simply because someone has created an account.
        </p>
        <p>
          Information may be shared, where appropriate and lawful, with:
        </p>
        <ul>
          <li>
            Dealerships or sellers to whom a buyer submits an enquiry or
            appointment request.
          </li>
          <li>
            Technology service providers supporting hosting, authentication,
            database infrastructure and platform operations.
          </li>
          <li>
            Professional advisers, regulators or authorities where legally
            required or necessary to protect legitimate rights.
          </li>
        </ul>
        <p>
          We intend to restrict sharing to information necessary for the relevant
          purpose and to establish appropriate safeguards with service providers.
        </p>
      </>
    ),
  },
  {
    title: "5. Storage and security",
    content: (
      <>
        <p>
          MACCHINA Automotive is being developed with security controls intended
          to protect personal information from unauthorised access, disclosure,
          alteration or loss.
        </p>
        <p>
          Planned and developing controls include access restrictions,
          authentication, database access policies, secure handling of
          credentials and safeguards for uploaded files.
        </p>
        <p>
          No online service can guarantee absolute security. We will continue
          reviewing and improving our safeguards as the platform develops.
        </p>
      </>
    ),
  },
  {
    title: "6. Retention of information",
    content: (
      <>
        <p>
          We intend to retain personal information only for as long as reasonably
          necessary for the purposes for which it was collected, applicable
          legal obligations, dispute resolution and legitimate operational
          requirements.
        </p>
        <p>
          Retention and deletion procedures will be established for accounts,
          enquiries, appointments, vehicle records, uploaded files and technical
          logs.
        </p>
      </>
    ),
  },
  {
    title: "7. Your data protection rights",
    content: (
      <>
        <p>
          Subject to applicable law, you may have rights concerning your personal
          information, including:
        </p>
        <ul>
          <li>Access to personal information held about you.</li>
          <li>Correction of inaccurate or incomplete information.</li>
          <li>Deletion of information where legally applicable.</li>
          <li>
            Objecting to certain processing or requesting restriction of
            processing.
          </li>
          <li>
            Withdrawal of consent where processing is based on consent.
          </li>
          <li>
            Requesting information about how your personal information is
            processed.
          </li>
        </ul>
        <p>
          Requests can be submitted through our privacy contact details, which
          will be published before launch.
        </p>
      </>
    ),
  },
  {
    title: "8. Cookies and technical tracking",
    content: (
      <>
        <p>
          The platform may use cookies or similar technologies for essential
          functionality, session management, security and, if implemented,
          analytics or other optional purposes.
        </p>
        <p>
          Details of the technologies used, their purposes and the choices
          available to users will be provided when those features are implemented.
        </p>
      </>
    ),
  },
  {
    title: "9. International transfers",
    content: (
      <>
        <p>
          Some technology providers may process or store information outside
          Kenya. Where personal information is transferred internationally, we
          intend to apply the safeguards and requirements prescribed by
          applicable data protection laws.
        </p>
      </>
    ),
  },
  {
    title: "10. Children and minors",
    content: (
      <>
        <p>
          MACCHINA Automotive is intended for people engaging in vehicle
          marketplace and dealership activities, not for children to independently
          create accounts or submit personal information.
        </p>
        <p>
            children&apos;s personal information
          legal requirements and appropriate safeguards must be followed.
        </p>
      </>
    ),
  },
  {
    title: "11. Changes to this notice",
    content: (
      <>
        <p>
        platform&apos;s services
          technology, data practices and legal requirements evolve.
        </p>
        <p>
          Significant changes will be communicated through appropriate channels
          where required.
        </p>
      </>
    ),
  },
  {
    title: "12. Contact and privacy complaints",
    content: (
      <>
        <p>
          A dedicated privacy contact and complaint submission process will be
          published before MACCHINA Automotive begins collecting personal
          information from real users.
        </p>
        <p>
          Users may also have the right to raise complaints with the Office of
          the Data Protection Commissioner in Kenya, subject to applicable law.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b0d10",
        color: "#f5f5f5",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <Link
          href="/"
          style={{
            color: "#c6a76a",
            textDecoration: "none",
            fontSize: "14px",
          }}
        >
          ← Back to MACCHINA Automotive
        </Link>

        <header
          style={{
            marginTop: "40px",
            marginBottom: "40px",
            paddingBottom: "30px",
            borderBottom: "1px solid #303741",
          }}
        >
          <p
            style={{
              color: "#c6a76a",
              letterSpacing: "4px",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            MACCHINA AUTOMOTIVE
          </p>

          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 48px)",
              marginTop: "18px",
              lineHeight: 1.2,
            }}
          >
            Privacy Notice
          </h1>

          <p
            style={{
              color: "#9ca3af",
              marginTop: "16px",
              lineHeight: 1.7,
            }}
          >
            How we intend to collect, use, protect and manage personal
            information on MACCHINA Automotive.
          </p>

          <div
            style={{
              marginTop: "24px",
              padding: "18px",
              border: "1px solid #8b6b37",
              borderRadius: "10px",
              background: "#17140f",
              color: "#e5c990",
              fontSize: "14px",
              lineHeight: 1.7,
            }}
          >
            <strong>Development draft:</strong> This notice is under development
            and has not yet been legally reviewed. Some privacy and security
            processes described here are planned and may not yet be implemented.
            This notice must be reviewed and updated to reflect actual data
            practices before the platform launches or collects personal
            information from real users.
          </div>

          <p
            style={{
              color: "#9ca3af",
              fontSize: "13px",
              marginTop: "20px",
            }}
          >
            Draft version · November 2026
          </p>
        </header>

        <div
          style={{
            display: "grid",
            gap: "36px",
          }}
        >
          {sections.map((section) => (
            <section
              key={section.title}
              style={{
                paddingBottom: "28px",
                borderBottom: "1px solid #252b33",
              }}
            >
              <h2
                style={{
                  fontSize: "22px",
                  marginBottom: "18px",
                  color: "#c6a76a",
                }}
              >
                {section.title}
              </h2>

              <div
                style={{
                  color: "#cbd5e1",
                  fontSize: "15px",
                  lineHeight: 1.8,
                }}
              >
                {section.content}
              </div>
            </section>
          ))}
        </div>

        <footer
          style={{
            marginTop: "50px",
            paddingTop: "30px",
            borderTop: "1px solid #303741",
            color: "#9ca3af",
            fontSize: "13px",
            lineHeight: 1.7,
          }}
        >
          <p>
            MACCHINA Automotive — A product in development under XABBY
            Technologies.
          </p>

          <p style={{ marginTop: "12px" }}>
            This document is a development draft and is not legal advice.
          </p>
        </footer>
      </div>
    </main>
  );
}