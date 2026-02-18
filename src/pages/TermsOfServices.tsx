import { motion } from 'framer-motion';

export function TermsOfServices() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto py-8 px-4 font-sans text-primary-text"
        >
            <h1 className="text-3xl font-bold mb-4 text-primary">Terms of Service</h1>
            <p className="text-sm text-secondary-text mb-8">Last updated: February 09, 2026</p>

            <div className="space-y-6 text-primary-text">
                <h2 className="text-2xl font-bold mt-8 mb-4">1. Acceptance of Terms</h2>
                <p>
                    By accessing and using AMIK CHAT, you accept and agree to be bound by the terms and provision of this agreement.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">2. Use of Service</h2>
                <p>
                    You agree to use the app only for lawful purposes. You are responsible for all content you post and activity that occurs under your account.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">3. User Conduct</h2>
                <p>
                    You agree not to use the service to send spam, harass others, or share illegal content. We reserve the right to terminate accounts that violate these rules.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">4. Limitation of Liability</h2>
                <p>
                    AMIK CHAT is provided "as is". We are not liable for any damages arising from your use of the service.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">5. Changes to Terms</h2>
                <p>
                    We reserve the right to modify these terms at any time. Your continued use of the service constitutes acceptance of those changes.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">Contact Us</h2>
                <p>
                    If you have any questions about these Terms, please contact us at <a href="mailto:info@amikchat.site" className="text-primary hover:underline">info@amikchat.site</a>.
                </p>
            </div>
        </motion.div>
    );
}
