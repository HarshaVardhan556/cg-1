"use client";
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const sections = [
  { id: "roles", title: "1. Roles and Definitions" },
  { id: "applicability", title: "2. Applicability & Relationship" },
  { id: "purpose-sdk", title: "3. Nature of Cognera SDK" },
  { id: "categories", title: "4. Categories of Data" },
  { id: "purpose-processing", title: "5. Purpose of Processing" },
  { id: "legal-basis", title: "6. Legal Basis" },
  { id: "retention", title: "7. Data Retention" },
  { id: "rights", title: "8. User Rights" },
  { id: "consent", title: "9. Consent Management" },
  { id: "sharing", title: "10. Data Sharing" },
  { id: "security", title: "11. Data Security" },
  { id: "intl-transfers", title: "12. International Transfers" },
  { id: "children", title: "13. Children's Privacy" },
  { id: "security-measures", title: "14. Security Measures" },
  { id: "cross-border", title: "15. Cross-Border Transfer" },
  { id: "special-provisions", title: "16. Special Provisions" },
  { id: "liability", title: "17. Liability and Indemnity" },
  { id: "amendments", title: "18. Amendments" },
  { id: "governing-law", title: "19. Governing Law" },
  { id: "acknowledgement", title: "20. Acknowledgement" },
  { id: "contact", title: "21. Support & Contact", highlight: true },
];

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-10% 0px -70% 0px" }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 120;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", color: "#111827", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .privacy-content h1 { font-size: 56px; font-weight: 800; letter-spacing: -0.04em; margin-bottom: 24px; color: #000; }
        .privacy-content h2 { font-size: 28px; font-weight: 700; margin-top: 64px; margin-bottom: 20px; color: #000; border-bottom: 1px solid #f3f4f6; padding-bottom: 12px; scroll-margin-top: 120px; }
        .privacy-content p { font-size: 16px; line-height: 1.8; color: #4b5563; margin-bottom: 24px; text-align: left; }
        .privacy-content li { font-size: 16px; line-height: 1.8; color: #4b5563; margin-bottom: 14px; }
        .privacy-content strong { color: #111827; font-weight: 600; }
        .privacy-content .meta { font-size: 14px; color: #9ca3af; margin-bottom: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; }
        
        .sidebar-link {
          display: block;
          padding: 8px 12px;
          font-size: 13px;
          font-weight: 500;
          color: #6b7280;
          text-decoration: none;
          border-left: 2px solid transparent;
          transition: all 0.2s;
          cursor: pointer;
        }
        .sidebar-link:hover { color: #111827; background: #f9fafb; }
        .sidebar-link.active { color: #000; font-weight: 700; border-left-color: #AAFF00; background: #f9fafb; }
        .sidebar-link.support-highlight { background: rgba(170, 255, 0, 0.15); color: #000; border-left-color: #AAFF00; font-weight: 800; }
        
        @media (max-width: 1024px) {
          .sidebar-nav { display: none; }
          .main-grid { grid-template-columns: 1fr !important; }
        }
        
        /* Custom scrollbar for sidebar */
        .sidebar-nav::-webkit-scrollbar { width: 4px; }
        .sidebar-nav::-webkit-scrollbar-track { background: transparent; }
        .sidebar-nav::-webkit-scrollbar-thumb { background: #f3f4f6; border-radius: 2px; }
        .sidebar-nav::-webkit-scrollbar-thumb:hover { background: #e5e7eb; }
      `}</style>
      
      <Navbar theme="light" />

      <main style={{ maxWidth: 1240, margin: "0 auto", padding: "140px 24px 100px" }}>
        <div className="main-grid" style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 64, alignItems: "flex-start" }}>
          
          {/* Sidebar */}
          <aside className="sidebar-nav" style={{ position: "sticky", top: 120, maxHeight: "calc(100vh - 160px)", overflowY: "auto", paddingRight: 20 }}>
            <div style={{ marginBottom: 24, fontSize: 11, fontWeight: 700, color: "#9ca3af", letterSpacing: "0.1em", textTransform: "uppercase" }}>Contents</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {sections.map((s) => (
                <div
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className={`sidebar-link ${activeSection === s.id ? "active" : ""} ${s.highlight ? "support-highlight" : ""}`}
                >
                  {s.title}
                </div>
              ))}
            </div>
          </aside>

          {/* Content */}
          <article className="privacy-content">
            <div className="meta">Published: Jan 02, 2026</div>
            <h1>Privacy Policy</h1>
            
            <p>
              This Privacy Policy ("Policy") is published by <strong>COGNERA DATA LABS PRIVATE LIMITED</strong>, a company incorporated under the Companies Act, 2013, bearing CIN <strong>U62091TS2025PTC206136</strong>, and having its registered office at Kutbullapur, Hyderabad ("Company"). This Policy governs the manner in which our Company collects, receives, processes, stores, transmits, protects, uses, discloses, and retains data through its software development kits, applications, AI/ML products, cloud platforms, websites, and related technology solutions, including but not limited to our software development kit ("SDK" or "Services").
            </p>
            
            <p>
              The Client App or Data Fiduciary ("Client App") using the SDK is solely responsible for obtaining all necessary consents from Users or device owners ("Users") in accordance with applicable laws, including the Digital Personal Data Protection Act, 2023 ("DPDP Act"). By integrating, installing, or using the SDK, the Client App confirms that it has obtained valid, informed, specific, and lawful consent from Users for any personal or digital personal data processed via the Services. The Company acts strictly as a Data Processor and does not collect, verify, or manage User consent on behalf of the Client App. The Company shall not be responsible or liable for any failure or deficiency arising from the Client App's collection, management, or verification of User consent, including consent required from minors or individuals requiring parental or guardian authorization.
            </p>

            <p>
              This Policy forms an integral part of the Terms of Service governing the SDK, and by accessing or using the SDK, both the Client App and the Users expressly confirm that they have read, understood, and voluntarily agreed to the terms contained herein. This Policy describes the manner in which the company process personal data and digital personal data in accordance with the DPDP Act, together with the Information Technology Act, 2000 ("IT Act") and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 ("SPDI Rules"), as amended from time to time, to the extent applicable. The Client App is fully responsible for ensuring lawful processing of data, fulfilling User rights, communicating necessary notices, maintaining accuracy of data, and complying with all retention, deletion, and other obligations mandated under applicable law. The Company provides the Services strictly in accordance with the Terms of Service and this Privacy Policy.
            </p>

            <p>
              This Policy also describes the categories of information processed and the purposes for which data is used, stored, and disclosed in connection with the Services. By using the SDK or Services, the Client App confirms acceptance of this Policy and its obligations.
            </p>

            <h2 id="roles">1. Roles and Definitions</h2>
            <p>For the purposes of this Policy:</p>
            <ul>
              <li><strong>1.1. "Data Principal / User"</strong> means an individual to whom personal data relates, including children or persons with disabilities acting through their lawful guardian, as defined under the Digital Personal Data Protection Act, 2023 ("DPDP Act").</li>
              <li><strong>1.2. "Data Fiduciary / Client App"</strong> means any person or entity who alone or jointly determines the purposes and means of processing personal data, as understood under the DPDP Act.</li>
              <li><strong>1.3. "Data Processor / Company"</strong> means the Company, which processes personal data on behalf of a Data Fiduciary.</li>
              <li><strong>1.4. "Personal Data / Digital Personal Data"</strong> means any information relating to an individual who is identifiable, directly or indirectly, by or in connection with such data.</li>
              <li><strong>1.5. "Processing"</strong> includes, wholly or partly, any operation or set of operations performed on personal data, including collection, recording, organization, storage, adaptation, retrieval, use, alignment, combination, indexing, sharing, transmission, restriction, erasure, or destruction.</li>
              <li><strong>1.6. "SDK"</strong> refers to the Company's Software Development Kit installed by the Client App to enable or support its services.</li>
            </ul>
            <p>Unless expressly provided otherwise under a written agreement with the Client App:</p>
            <ul>
              <li>i. The Client App acts as the Data Fiduciary in relation to all end-user personal data and is solely responsible for obtaining consent, ensuring lawful processing, and fulfilling all obligations under applicable laws, including the DPDP Act.</li>
              <li>ii. The Company acts solely as a Data Processor, performing processing activities strictly on behalf of the Data Fiduciary and in accordance with a Data Processing Agreement (DPA) or SDK license.</li>
            </ul>
            <p>In exceptional cases where the Company independently determines the purposes and means of processing such as providing direct dashboards or services to end users under a separate contractual arrangement the Company may act as a Data Fiduciary and shall comply with obligations applicable to a Data Fiduciary under the DPDP Act.</p>

            <h2 id="applicability">2. Applicability & Contractual Relationship</h2>
            <p>2.1. This Policy applies to all Client Apps and Users accessing or using the Services.</p>
            <p>2.2. The Client App, acting as the Data Fiduciary, bears full and exclusive responsibility for:</p>
            <ul>
              <li>a) Obtaining valid, informed, and lawful consent from Users;</li>
              <li>b) Issuing all required notices to Users;</li>
              <li>c) Verifying parental or guardian consent where applicable; and</li>
              <li>d) Complying with all other obligations imposed on a Data Fiduciary under applicable laws, including the Digital Personal Data Protection Act, 2023 ("DPDP Act") and other relevant regulations as amended from time to time.</li>
            </ul>
            <p>2.3. The Company acts solely as a Data Processor and processes personal or digital personal data strictly in accordance with documented, lawful, and written instructions provided by the Client App. The Client App, acting as Data Fiduciary, is solely responsible for obtaining consent, issuing required notices, managing data principals' rights, and configuring and enabling SDK permissions, feature flags, consent mechanisms, data collection scope, and usage parameters in accordance with applicable law, platform policies, and its own privacy obligations. The Company shall not be responsible or liable for any acts, omissions, misconfigurations, over-collection, excessive processing, or unlawful enablement of SDK functionality resulting from the Client App's implementation choices, settings, or technical integration.</p>
            <p>2.4. In the event of any conflict or inconsistency between the terms of this Privacy Policy and the terms of any Data Processing Agreement or equivalent written agreement executed between the Company and a Client App, the terms of such Data Processing Agreement shall prevail to the extent of such conflict.</p>

            <h2 id="purpose-sdk">3. Purpose and Nature of the Cognera SDK</h2>
            <p>3.1. The Company is engaged in the business of designing, developing, customizing, licensing, and supporting software, applications, artificial intelligence, and data analytics platforms, including SaaS, PaaS, and AI/ML-based products, in India.</p>
            <p>3.2. The Company's SDK is a proprietary software component designed to capture device-level usage patterns solely for the legitimate purpose of providing behavioural analytics, screen time metrics, and usage insights to Client Apps and associated enterprise systems. The SDK generates category-level and behavioural insights in a pseudonymised or anonymised manner and provides such insights to Client Apps and enterprise customers strictly for lawful product, productivity, and analytics use cases.</p>
            <p>3.3. The SDK operates in a non-invasive manner, measuring only aggregated and anonymised usage data. It expressly avoids the collection or processing of sensitive personal data. To the extent any pseudonymised data is processed for technical or analytical purposes, such data is handled in accordance with applicable law, including the Digital Personal Data Protection Act, 2023.</p>
            <p>3.4. The SDK is developed and functions in accordance with privacy-by-design, data minimization, and purpose limitation principles, and operates strictly within the scope disclosed in this Policy.</p>

            <h2 id="categories">4. Categories of Data Collected</h2>
            <p><strong>4.1. On-Device Event Data (Non-Personal Data):</strong> The SDK may collect and process device-level, non-personally identifiable usage events solely to generate aggregated insights. These events do not reveal User identity and are used exclusively to compute aggregated behavioural analytics. Such data includes but not limited to:</p>
            <ul>
              <li>a) Application package names;</li>
              <li>b) Session start and end times;</li>
              <li>c) Screen ON and screen OFF timestamps;</li>
              <li>d) Foreground/background application switching events;</li>
              <li>e) Device uptime and session durations.</li>
            </ul>
            <p>The SDK records application switching solely as discrete, event-based timestamps reflecting transitions between applications. The SDK does not perform continuous monitoring, real-time observation, background surveillance, or ongoing tracking of User activity beyond such discrete events.</p>
            <p><strong>4.2. Derived / Computed Data (Non-Personal Data):</strong> Through algorithmic processing, the SDK may generate derived datasets that are pseudonymised, anonymised, and aggregated. All derived datasets uploaded to Company servers are de-identified, anonymised, and aggregated, ensuring that individual Users will not be identified. Examples include:</p>
            <ul>
              <li>a) Application category labels (e.g., productivity, social, entertainment);</li>
              <li>b) Category-wise screen time data;</li>
              <li>c) Total daily or weekly usage sessions;</li>
              <li>d) Behavioural patterns and anonymised insights;</li>
              <li>e) Device usage trends for analytical purposes.</li>
            </ul>
            <p><strong>4.3. Technical and Diagnostic Information (Non-Personal):</strong> The SDK may collect technical and diagnostic data to support performance monitoring, troubleshooting, and analytical purposes. The UUID is not linked to any personal identifier and may be reset or removed at any time. This includes:</p>
            <ul>
              <li>a) Device manufacturer, model, and technical specifications;</li>
              <li>b) Operating system version and SDK version;</li>
              <li>c) Randomized, non-identifiable device identifiers (UUID);</li>
              <li>d) Performance metrics and error logs (anonymised);</li>
              <li>e) Network connectivity type (e.g., Wi-Fi, cellular) for technical optimization.</li>
            </ul>

            <h2 id="purpose-processing">5. Purpose of Data Processing</h2>
            <p>The Company processes data collected through the SDK exclusively for the following lawful purposes:</p>
            <p>5.1. Providing Analytics Services: To generate aggregated, anonymised behavioural analytics, screen time metrics, and usage insights for Client Apps and enterprise customers.</p>
            <p>5.2. Product Improvement: To improve the SDK's functionality, performance, and reliability through technical diagnostics and performance monitoring.</p>
            <p>5.3. Compliance and Legal Obligations: To comply with applicable laws, regulations, legal processes, or governmental requests.</p>
            <p>5.4. Security and Fraud Prevention: To detect, prevent, and address technical issues, security threats, fraud, or abuse.</p>
            <p>5.5. Business Operations: To manage SDK operations, support services, and maintain business continuity, subject to applicable data protection requirements.</p>

            <h2 id="legal-basis">6. Legal Basis for Processing</h2>
            <p>6.1. The Company processes data under the legal basis of legitimate interests, contractual necessity, and compliance with legal obligations, as applicable under the DPDP Act and other relevant Indian laws.</p>
            <p>6.2. The Client App, acting as Data Fiduciary, is responsible for establishing and maintaining a valid legal basis for processing User data, including obtaining necessary consent where required under applicable law.</p>

            <h2 id="retention">7. Data Retention</h2>
            <p>7.1. The Company retains SDK-related data only for as long as necessary to fulfill the purposes outlined in this Policy, comply with legal obligations, resolve disputes, and enforce agreements.</p>
            <p>7.2. Aggregated and anonymised data may be retained for longer periods for analytical, research, or business purposes, provided such data cannot be used to identify individual Users.</p>
            <p>7.3. Upon termination of the SDK integration or upon request by the Client App (subject to legal and contractual requirements), the Company will delete or return SDK-related data in accordance with applicable law and the terms of any Data Processing Agreement.</p>

            <h2 id="rights">8. User Rights</h2>
            <p>Under the DPDP Act and applicable laws, Data Principals (Users) have the following rights, which must be exercised through the Client App acting as Data Fiduciary:</p>
            <p>8.1. Right to Access: Users may request access to their personal data processed through the SDK.</p>
            <p>8.2. Right to Correction: Users may request correction of inaccurate or incomplete data.</p>
            <p>8.3. Right to Erasure: Users may request deletion of their personal data, subject to legal and contractual obligations.</p>
            <p>8.4. Right to Grievance Redressal: Users may lodge complaints or grievances regarding data processing activities.</p>
            <p>8.5. Right to Nominate: Users may nominate another individual to exercise their rights in the event of death or incapacity.</p>
            <p>All requests to exercise these rights must be directed to the Client App, which is responsible for processing such requests and coordinating with the Company where necessary. The Company will assist the Client App in fulfilling User rights requests to the extent required under applicable law and any Data Processing Agreement.</p>

            <h2 id="consent">9. Consent Management</h2>
            <p>9.1. The Client App, acting as Data Fiduciary, is solely responsible for obtaining valid, informed, specific, and unambiguous consent from Users before enabling SDK processing activities.</p>
            <p>9.2. Consent must be obtained in accordance with the DPDP Act and other applicable laws, including special requirements for children and persons with disabilities.</p>
            <p>9.3. The Company does not collect, verify, or manage User consent and acts strictly as a Data Processor based on the Client App's instructions and representations regarding consent.</p>
            <p>9.4. Users may withdraw consent at any time through the Client App, and the Client App is responsible for ensuring that withdrawal of consent is respected and communicated to the Company.</p>

            <h2 id="sharing">10. Data Sharing and Disclosure</h2>
            <p>10.1. The Company does not sell, rent, or trade SDK-related data to third parties for marketing or commercial purposes.</p>
            <p>10.2. Data may be shared with:</p>
            <ul>
              <li>a) Client Apps and enterprise customers for whom the analytics services are provided;</li>
              <li>b) Sub-processors and service providers who assist in SDK operations, subject to contractual safeguards;</li>
              <li>c) Legal and regulatory authorities when required by law or to protect rights and safety;</li>
              <li>d) Business partners or affiliates in connection with mergers, acquisitions, or business transfers, subject to applicable data protection requirements.</li>
            </ul>
            <p>10.3. All data sharing is conducted in accordance with applicable law, this Policy, and any Data Processing Agreement.</p>

            <h2 id="security">11. Data Security</h2>
            <p>11.1. The Company implements technical and organizational measures to protect SDK-related data against unauthorized access, alteration, disclosure, or destruction.</p>
            <p>11.2. Security measures include encryption, access controls, regular security assessments, and compliance with industry standards.</p>
            <p>11.3. While the Company strives to maintain robust security practices, no system can guarantee absolute security, and the Company shall not be liable for security breaches arising from factors beyond its reasonable control.</p>

            <h2 id="intl-transfers">12. International Data Transfers</h2>
            <p>12.1. SDK-related data may be stored or processed on servers located in India or in jurisdictions that lawfully permit data transfers from India.</p>
            <p>12.2. Any cross-border transfer is carried out in compliance with applicable Indian laws and with appropriate safeguards to ensure data protection.</p>

            <h2 id="children">13. Children's Privacy</h2>
            <p>13.1. Where the SDK is used in relation to children, the Client App is solely responsible for obtaining verifiable parental or guardian consent as required under applicable law.</p>
            <p>13.2. The SDK will not be used for any form of tracking, profiling, or processing prohibited for children under the DPDP Act.</p>

            <h2 id="security-measures">14. Security Measures</h2>
            <p>14.1. Encryption: The Company employs industry-standard encryption protocols for data in transit and at rest to protect SDK-related data from unauthorized access, interception, or disclosure.</p>
            <p>14.2. Logging and Monitoring: The Company maintains continuous system logs and monitoring tools for operational, diagnostic, and security purposes. Logs are retained for a minimum period of one (1) year, or such other period as may be required under applicable law.</p>
            <p>14.3. Backup and Business Continuity: Encrypted backups, redundancy mechanisms, and disaster recovery infrastructure are maintained to ensure availability and continuity of operations in case of system failures, outages, or emergencies.</p>
            <p>14.4. Contractual Safeguards with Sub-Processors: All sub-processors and service providers engaged by the Company are contractually required to implement security measures equivalent to or exceeding the standards adopted by the Company and to process data only for authorised purposes.</p>
            <p>14.5. Security Disclaimer: While the Company implements industry-standard safeguards and endeavours to maintain robust security practices, no system can guarantee absolute security. The Company, however, commits to maintaining security at or above the levels required under the DPDP Act, IT Act, and other applicable Indian regulations.</p>
            <p>14.6. Data Breach and Security Incident Notification: In the event of a confirmed security incident or data breach affecting SDK-related data, the Company will notify the Client App in a timely manner. The Company shall not be responsible for notifying Data Principals directly except where required by applicable law. The Client App remains responsible for any legal or regulatory notifications to Users and for compliance with applicable breach notification requirements.</p>

            <h2 id="cross-border">15. Cross-Border Data Transfer</h2>
            <p>SDK-related data may be stored or processed on servers located in India or in jurisdictions that lawfully permit data transfers from India and provide comparable levels of data protection. Any cross-border transfer, where applicable, is carried out in compliance with the applicable laws of India and relevant rules or governmental directions. The Company ensures that all overseas processors and sub-processors operate under contractual, technical, and organisational safeguards that meet or exceed Indian data protection requirements. Details of specific hosting regions may be disclosed in SDK documentation or provided upon request, subject to security considerations.</p>

            <h2 id="special-provisions">16. Special Provisions for Children and Persons with Disabilities</h2>
            <p>Where the SDK is used in relation to children or persons with disabilities requiring lawful guardian consent, the Client App, acting as Data Fiduciary, is solely responsible for obtaining and validating verifiable parental or guardian consent as required under applicable law, and for providing all necessary notices before enabling SDK processing. The SDK will not be used for any form of tracking, profiling, or processing prohibited for children under the DPDP Act, including targeted advertising or behaviourally harmful analytics. The Company acts strictly as a Data Processor in such scenarios and shall not be liable for any failure by the Client App to obtain valid consent, conduct appropriate verification, or comply with statutory obligations related to such Data Principals.</p>

            <h2 id="liability">17. Liability and Indemnity</h2>
            <p>17.1. No Liability for Failures of the Client App (Data Fiduciary): The Company operates solely as a Data Processor and shall not, under any circumstances, be liable for any act, omission, or failure attributable to the Client App in its capacity as Data Fiduciary. This includes the Client App's failure to obtain valid, verified or lawful consent; failure to provide an adequate notice; any wrongful, excessive or unauthorised processing of data; any mishandling, misconfiguration, misuse or unauthorised disclosure of SDK-related data; and any regulatory, civil or criminal consequences arising from its own non-compliance. All compliance obligations regarding lawful processing, consent, notices, and user rights rest solely with the Client App.</p>
            <p>17.2. No Liability for Third-Party Systems or External Failures: The Company shall not be responsible for failures or breaches arising from third-party cloud providers, hosting partners, or external service providers; nor shall it be liable for security incidents caused by zero-day vulnerabilities, cyberattacks, force majeure events or any compromise occurring on user devices or within the Client App's infrastructure. Any loss, damage or breach caused by incorrect implementation, insecure integration, or configuration errors attributable to the Client App also falls outside the Company's responsibility.</p>
            <p>17.3. Limitation of Liability of the Company: To the extent permitted under applicable law, and only where a breach is directly and solely caused by the Company's wilful misconduct or gross negligence, the Company's total aggregate liability shall be limited to the fees actually paid by the Client App for the Services during the twelve (12) months preceding the event giving rise to the claim, or the actual proven direct loss, whichever is lower. Under no circumstances shall the Company be liable for any indirect, incidental, consequential, punitive, exemplary or special damages, including loss of profits, loss of data, loss of business, or reputational harm, whether or not such damages were foreseeable.</p>
            <p>17.4. Indemnification by the Client App: The Client App agrees to indemnify, defend and hold harmless the Company, its officers and affiliates from any claims, penalties, damages, losses, liabilities or legal expenses arising from the Client App's breach of applicable data protection laws; failure to obtain valid consent (including parental or guardian consent); failure to comply with notice and transparency obligations; misuse or wrongful processing of SDK-related data; or any negligent or unlawful act committed by the Client App or its personnel. This indemnity survives termination of the SDK integration and any associated agreements.</p>
            <p>17.5. Disclaimer: The Company provides the SDK and associated services on an "as-is" and "as-available" basis and makes no representations or warranties, express or implied, regarding the completeness, accuracy, reliability, or fitness for a particular purpose of the SDK or the data processed through it. While the Company implements reasonable technical and organisational safeguards in accordance with applicable law, it does not guarantee that the SDK will operate uninterrupted, error-free, or free from security vulnerabilities. The Company shall not be liable for any indirect, incidental, consequential, punitive, or special damages, including but not limited to loss of profits, loss of business, loss of data, or reputational harm arising from the use of the SDK, integration with the Client App, or reliance on any insights, reports, or analytics provided. Users and Client Apps acknowledge and agree that all risks associated with the use of the SDK, including reliance on any data generated, remain solely with the Client App and its Users.</p>

            <h2 id="amendments">18. Amendments and Version Control</h2>
            <p>The Company reserves the right to amend, modify, or update this Privacy Policy at any time to reflect changes in applicable law, technology, business practices, or processing operations. The effective date of the current version will be clearly indicated by the "Last Updated on 2nd January 2026" line on the Company's official website. All updates to this Privacy Policy will be published on the Company's website, and it is the responsibility of the Client App and Users to review the Policy periodically. Continued use, integration, or enabling of the SDK following the publication of an updated Privacy Policy constitutes deemed acceptance of the changes, and the amended version shall take effect immediately from the date of publication. Users and Client Apps remain bound by the updated Policy from the effective date. Where required under applicable law, fresh consent from Users must be obtained by the Client App in accordance with Sections 8 and 9 of this Policy. The Company shall not be liable for any failure by the Client App or Users to review updated versions of this Privacy Policy.</p>

            <h2 id="governing-law">19. Governing Law and Jurisdiction</h2>
            <p>This Privacy Policy shall be governed by and construed exclusively in accordance with the laws of India. The courts and tribunals at Hyderabad, Telangana, India shall have sole and exclusive jurisdiction in respect of any dispute, claim, action, or proceeding arising out of or relating to this Policy, the SDK, or any processing of data carried out by the Company.</p>

            <h2 id="acknowledgement">20. Acknowledgement and Consent</h2>
            <p>By integrating, installing, enabling, or using the SDK, the Client App and Users expressly acknowledge that they have read, understood, and agreed to the terms of this Privacy Policy. They confirm that they provide free, informed, specific, and unambiguous consent to the processing activities described herein and acknowledge their rights and obligations under the DPDP Act and applicable laws. The Client App further acknowledges that it acts as the Data Fiduciary and that the Company shall not be liable for any misuse, breach, or non-compliance arising from acts or omissions of the Client App.</p>

            <h2 id="contact">21. Grievance Officer and Contact Information</h2>
            <div style={{ 
              background: "rgba(170, 255, 0, 0.05)", 
              border: "1px solid rgba(170, 255, 0, 0.2)", 
              borderRadius: "16px", 
              padding: "32px", 
              marginTop: "24px" 
            }}>
              <p style={{ margin: 0, marginBottom: "16px" }}>For any queries, concerns, complaints, or to exercise rights in relation to SDK-related data, Data Principals and Client Apps may contact the Company's designated Grievance Officer.</p>
              <p style={{ margin: 0, marginBottom: "24px" }}>Complaints will be acknowledged and addressed within the timelines prescribed under applicable law or, where no specific period is mandated, within 30 working days of receipt and verification of the request.</p>
              <div style={{ 
                borderTop: "1px solid rgba(170, 255, 0, 0.1)", 
                paddingTop: "24px",
                display: "grid",
                gap: "8px"
              }}>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>Contact Details</span>
                <p style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#000" }}>Cognera Data Labs Private Limited</p>
                <p style={{ margin: 0, color: "#4b5563" }}>Registered office at Kutbullapur, Hyderabad<br />Hyderabad, Telangana.</p>
                <div style={{ marginTop: "12px" }}>
                  <a href="mailto:contact@cogneradatalabs.com" style={{ 
                    display: "inline-flex", 
                    alignItems: "center", 
                    gap: "8px", 
                    background: "#000", 
                    color: "#AAFF00", 
                    padding: "10px 20px", 
                    borderRadius: "10px", 
                    fontWeight: 700, 
                    textDecoration: "none",
                    fontSize: "14px"
                  }}>
                    Email: contact@cogneradatalabs.com
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
