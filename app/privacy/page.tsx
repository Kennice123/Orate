export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Last updated: July 21, 2025
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 text-gray-700 dark:text-gray-300 leading-relaxed">

          <section>
            <p>
              Orate ("we", "our", or "us") operates the Orate web application.
              This Privacy Policy explains how we collect, use, and protect your
              information when you use our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Information We Collect
            </h2>

            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Account Information
            </h3>
            <p className="mb-4">
              When you create an account, we collect your name, email address,
              and authentication data through our authentication provider (Clerk).
            </p>

            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Transcription Content
            </h3>
            <p className="mb-4">
              Audio files are sent to Deepgram for transcription processing and
              are not stored by Orate. Only the resulting transcript text is
              saved to your account.
            </p>

            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Usage Data
            </h3>
            <p>
              We may collect basic usage data such as browser type, device type,
              and general analytics to improve our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>To provide transcription services</li>
              <li>To manage your account</li>
              <li>To improve our platform</li>
              <li>To process payments when applicable</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Third-Party Services
            </h2>
            <p className="mb-4">
              We use the following trusted third-party services to operate Orate:
            </p>
            <div className="space-y-3">
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Clerk</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Handles user authentication and account management
                  </p>
                </div>
              </div>
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Supabase</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Stores your transcript text and account data securely
                  </p>
                </div>
              </div>
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Deepgram</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Processes audio for transcription. Audio is not retained after processing
                  </p>
                </div>
              </div>
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Stripe</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Handles payment processing securely. We do not store card details
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Data Security
            </h2>
            <p>
              We take reasonable technical and organizational measures to protect
              your data from unauthorized access, loss, or misuse. However, no
              system is guaranteed to be 100% secure. We recommend using a strong
              password and keeping your account credentials private.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Data Retention
            </h2>
            <p>
              We retain your transcript text and account information for as long
              as your account is active. You may delete individual transcripts at
              any time from your dashboard. To request full account deletion,
              contact us at the email below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Your Rights
            </h2>
            <p className="mb-4">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw consent at any time</li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, contact us at{" "}
              <a
                href="mailto:temikennice7@gmail.com"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                temikennice7@gmail.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Children's Privacy
            </h2>
            <p>
              Orate is not intended for individuals under the age of 13. We do
              not knowingly collect personal information from children. If you
              believe a child has provided us with their data, please contact us
              and we will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. When we do,
              we will update the date at the top of this page. Continued use of
              the service after changes constitutes your acceptance of the
              updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions or concerns about this Privacy Policy,
              please contact us:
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