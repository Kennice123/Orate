export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-6 py-16">

        {/* Header */}
        <div className="mb-12">
          <a
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm mb-8 inline-block"
          >
            ← Back to Orate
          </a>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mt-4">
            Terms of Service
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Last updated: July 21, 2025
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 text-gray-700 dark:text-gray-300 leading-relaxed">

          <section>
            <p>
              These Terms of Service ("Terms") govern your access to and use of
              Orate ("the Service"), operated by Orate. By creating an account
              or using the Service, you agree to be bound by these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Use of Service
            </h2>
            <p className="mb-4">
              You agree to use Orate only for lawful purposes. You may not use
              the service to:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Upload or transcribe illegal or harmful content</li>
              <li>
                Transcribe copyrighted material without proper authorization
              </li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Resell or redistribute the service without permission</li>
              <li>Use the service in any way that violates applicable laws</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Account Responsibility
            </h2>
            <p>
              You are responsible for maintaining the confidentiality of your
              account credentials and for all activities that occur under your
              account. Notify us immediately at{" "}
              <a
                href="mailto:temikennice7@gmail.com"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                temikennice7@gmail.com
              </a>{" "}
              if you suspect unauthorized access to your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Payments & Subscriptions
            </h2>
            <p className="mb-4">
              Certain features of Orate require a paid subscription. By
              subscribing, you agree to:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Pay all applicable fees for your selected plan</li>
              <li>
                Provide accurate and up-to-date billing information
              </li>
              <li>
                Accept that fees are non-refundable unless required by
                applicable law
              </li>
            </ul>
            <p className="mt-4">
              We reserve the right to change pricing at any time with reasonable
              notice. Continued use after a price change constitutes acceptance
              of the new pricing.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Intellectual Property
            </h2>
            <p>
              You retain full ownership of your transcripts and any content you
              create using Orate. Orate does not claim any ownership rights over
              your data. By using the service, you grant Orate a limited license
              to process and store your content solely for the purpose of
              providing the service to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Service Availability
            </h2>
            <p>
              We strive to keep Orate running smoothly but do not guarantee
              uninterrupted availability. We may modify, suspend, or discontinue
              the service at any time without prior notice. We are not liable for
              any loss resulting from service interruptions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Limitation of Liability
            </h2>
            <p>
              Orate is provided "as is" and "as available" without warranties of
              any kind, either express or implied. To the fullest extent
              permitted by law, Orate shall not be liable for any indirect,
              incidental, special, or consequential damages arising from your use
              of the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Termination
            </h2>
            <p>
              We reserve the right to suspend or terminate your account at our
              discretion if you violate these Terms or engage in conduct we
              determine to be harmful to other users or the service. You may
              also delete your account at any time by contacting us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Governing Law
            </h2>
            <p>
              These Terms are governed by and construed in accordance with the
              laws of the Federal Republic of Nigeria. Any disputes arising from
              these Terms shall be subject to the exclusive jurisdiction of the
              courts of Nigeria.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Changes to These Terms
            </h2>
            <p>
              We may update these Terms from time to time. When we do, we will
              update the date at the top of this page. Continued use of Orate
              after changes are made constitutes your acceptance of the new
              Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              10. Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions about these Terms, please contact us:
            </p>
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-lg space-y-2">
              <p>
                <span className="font-medium text-gray-900 dark:text-white">
                  Email:
                </span>{" "}
                <a
                  href="mailto:temikennice7@gmail.com"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  temikennice7@gmail.com
                </a>
              </p>
              <p>
                <span className="font-medium text-gray-900 dark:text-white">
                  Company:
                </span>{" "}
                Orate
              </p>
              <p>
                <span className="font-medium text-gray-900 dark:text-white">
                  Country:
                </span>{" "}
                Nigeria
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}