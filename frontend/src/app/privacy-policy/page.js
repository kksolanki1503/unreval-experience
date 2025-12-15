const { default: Image } = require("next/image");

const PrivacyPolicy = () => {
  return (
    <div className="w-full">
      <div className="mx-[2.25vw] mt-[2.25vw] md:h-[400px] h-auto relative overflow-hidden rounded-2xl ">
        <Image
          src={"/booking/bookingbackground.jpg"}
          alt="image"
          layout="responsive"
          className="object-cover w-full h-full overflow-hidden bg-bottom "
          width={500}
          height={400}
        />
        <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full font-bold text-white md:text-5xl tem-2xl">
          Privacy Policy
        </div>
      </div>
      <div className="flex flex-col md:gap-[100px] gap-[60px]">
        <div className="px-[2.25vw] mt-[2.25vw] ">
          <p>
            <span>
              Welcome to Unravel Experiences (&ldquo;Company,&rdquo;
              &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). Your
              privacy is important to us, and we are committed to protecting
              your personal data and information when you use our services,
              including our mobile application, website, customer support, or
              any other traveling-related services. This Privacy policy sums up
              how we collect, use, store, and protect your personal data or
              information. By using our services, you agree to the terms
              mentioned in this Privacy Policy.&nbsp;
            </span>
          </p>
          <p>
            <span>
              With our Privacy Policy, we ensure your personal data remains
              confidential, secure, and only for intended purposes. This Privacy
              policy also outlines your rights to the data you provide to us and
              how it is used.
            </span>
          </p>
          <p class="demoTitle">&nbsp;</p>
          <h2>
            <strong>Information We Collect</strong>
          </h2>
          <p>
            <span>
              We collect personal and non-personal information to make your
              travelling experience better.&nbsp;
            </span>
          </p>
          <p class="demoTitle">&nbsp;</p>
          <ol>
            <li>
              <h3>
                <strong>Personal Information</strong>
                <span>&nbsp;</span>
              </h3>
            </li>
          </ol>
          <p class="demoTitle">&nbsp;</p>
          <p>
            <span>
              We may collect personal data when you book a package, create an
              account, contact customer service, or interact with our services,
              including:&nbsp;
            </span>
          </p>
          <p class="demoTitle">&nbsp;</p>
          <ul>
            <li>
              <strong>Identity Data:</strong>
              <span>
                &nbsp; Full name, date of birth, gender, passport/visa
                details&nbsp;
              </span>
            </li>
          </ul>
          <p class="demoTitle">&nbsp;</p>
          <ul>
            <li>
              <strong>Contact Details</strong>
              <span>:&nbsp; Email address, phone number, mailing address</span>
            </li>
          </ul>
          <p class="demoTitle">&nbsp;</p>
          <ul>
            <li>
              <strong>Payment Information:</strong>
              <span>&nbsp; Credit/debit details, billing address</span>
            </li>
          </ul>
          <p class="demoTitle">&nbsp;</p>
          <ul>
            <li>
              <strong>Travel Information</strong>
              <span>
                :&nbsp; Flight details, hotel bookings, tour bookings, meals,
                preferences, and any other special requests.&nbsp;
              </span>
            </li>
          </ul>
          <p class="demoTitle">&nbsp;</p>
          <ul>
            <li>
              <strong>Account Details</strong>
              <span>: Login credentials, account preferences</span>
            </li>
          </ul>
          <p class="demoTitle">&nbsp;</p>
          <ul>
            <li>
              <strong>Communication mediums:</strong>
              <span>
                {" "}
                Messages, feedback, and reviews shared via WhatsApp or any other
                app.&nbsp;
              </span>
            </li>
          </ul>
          <p class="demoTitle">
            <br />
            <br />
          </p>
          <h3>
            <strong>b. Non-Personal Information</strong>
          </h3>
          <p>
            <span>We may gather non-personal data, such as:</span>
          </p>
          <ul>
            <li>
              <strong>Device and Technical Information</strong>
              <span>
                : IP address, device ID, operating system, browser data
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>Cookies and Tracking Data</strong>
              <span>
                : Website usage data, browsing operation, interactions with our
                ads and services
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <p>
            <strong>How We Use Your Information</strong>
          </p>
          <p>
            <span>We use your data for various purposes, including:</span>
          </p>
          <ul>
            <li>
              <strong>To process and manage bookings</strong>
              <span>
                : Ensuring smooth travel arrangements, payment&nbsp; processing,
                and confirmations
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>To provide customer support</strong>
              <span>
                : Assisting with travel queries, cancellations, and refunds
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>To enhance user experience: </strong>
              <span>
                Personalizing recommendations and travel offers based on past
                behaviour.
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>To communicate with you</strong>
              <span>
                : Sending emails, SMS, or notifications regarding your travel
                plans, special offers, and updates
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>To comply with legal obligations</strong>
              <span>
                : Meeting regulatory and government requirements for travel
                services
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>To prevent fraud and security risks</strong>
              <span>
                : Detecting suspicious activity and ensuring platform security
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <h2>
            <strong>4. How We Share Your Information</strong>
          </h2>
          <p>
            <span>We </span>
            <strong>do not sell or rent</strong>
            <span>
              {" "}
              your personal information. However, we may share it with third
              parties in the following circumstances:
            </span>
          </p>
          <ul>
            <li>
              <strong>Travel Service Providers</strong>
              <span>
                : Airlines, hotels, car rental agencies, tour operators, and
                third-party booking partners to facilitate your reservations
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>Payment Processors</strong>
              <span>
                : Banks, financial institutions, and fraud prevention agencies
                to complete transactions securely
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>Legal and Regulatory Authorities</strong>
              <span>
                : If required by law, government authorities, or to protect our
                legal rights
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>Marketing and Advertising Partners</strong>
              <span>
                : With your consent, we may share data with third-party
                advertising networks for personalized travel promotions
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <h2>
            <strong>5. How We Protect Your Information</strong>
          </h2>
          <p>
            <span>
              We take data security seriously and implement measures to
              safeguard your information, including:
            </span>
          </p>
          <ul>
            <li>
              <strong>Encryption and Secure Transactions</strong>
              <span>
                : Payment data is encrypted using industry-standard security
                protocols
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>Access Control</strong>
              <span>
                : Restricted access to sensitive data, available only to
                authorized personnel
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>Regular Security Audits</strong>
              <span>
                : We monitor and update our security systems to prevent data
                breaches
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <h2>
            <strong>6. Your Rights and Choices</strong>
          </h2>
          <p>
            <span>
              You have the following rights regarding your personal data:
            </span>
          </p>
          <h3>
            <strong>a. Access and Correction</strong>
          </h3>
          <ul>
            <li>
              <span>
                You can request access to your personal data and update any
                inaccurate information.
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <h3>
            <strong>b. Data Deletion</strong>
          </h3>
          <ul>
            <li>
              <span>
                You may request that we delete your data, subject to legal and
                business obligations.
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <h3>
            <strong>c. Opt-Out of Marketing</strong>
          </h3>
          <ul>
            <li>
              <span>
                You can unsubscribe from promotional emails and messages at any
                time.
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <h3>
            <strong>d. Cookie Preferences</strong>
          </h3>
          <ul>
            <li>
              <span>
                You can manage or disable cookies through your browser settings.
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <h2>
            <strong>7. Cookies and Tracking Technologies</strong>
          </h2>
          <p>
            <span>
              Our website uses cookies and similar technologies to enhance user
              experience and analyze website traffic.
            </span>
          </p>
          <ul>
            <li>
              <strong>Essential Cookies</strong>
              <span>: Required for website functionality</span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>Analytics Cookies</strong>
              <span>
                : Used to understand user behavior and improve services
              </span>
              <span>
                <br />
                <br />
              </span>
            </li>
            <li>
              <strong>Marketing Cookies</strong>
              <span>: Used for personalized advertising campaigns</span>
              <span>
                <br />
                <br />
              </span>
            </li>
          </ul>
          <p>
            <span>
              You can modify your cookie preferences in your browser settings.
            </span>
          </p>
          <h2>
            <strong>8. Data Retention</strong>
          </h2>
          <p>
            <span>
              We retain your personal data only as long as necessary to fulfill
              the purposes outlined in this Privacy Policy. If you request
              deletion, we will securely erase your data unless required by law.
            </span>
          </p>
          <h2>
            <strong>9. Third-Party Links</strong>
          </h2>
          <p>
            <span>
              Our website may contain links to third-party websites or services.
              We are not responsible for their privacy practices and encourage
              you to review their policies before sharing your data.
            </span>
          </p>
          <h2>
            <strong>10. International Data Transfers</strong>
          </h2>
          <p>
            <span>
              If you access our services from outside [Insert Country], your
              data may be transferred to servers located in other countries with
              different data protection laws. We ensure that international
              transfers comply with legal requirements.
            </span>
          </p>
          <h2>
            <strong>11. Children&apos; Privacy</strong>
          </h2>
          <p>
            <span>
              Our services are not intended for children under 16. We do not
              knowingly collect personal data from minors. If you believe we
              have inadvertently collected such data, please contact us.
            </span>
          </p>
          <h2>
            <strong>12. Changes to This Privacy Policy</strong>
          </h2>
          <p>
            <span>
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with the updated &quot;Last
              Updated&quot; date. Continued use of our services after changes
              means you accept the updated policy.
            </span>
          </p>
          <h2>
            <strong>13. Contact Us</strong>
          </h2>
          <p>
            <span>
              If you have any questions about this Privacy Policy or how we
              handle your data, you can reach us at:
            </span>
          </p>
          <ul>
            <li>
              <span>Contact number&nbsp;</span>
            </li>
            <li>
              <span>Email&nbsp;</span>
            </li>
            <li>
              <span>Address </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
export default PrivacyPolicy;
