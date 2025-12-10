import { Footer } from "@/components/landing/footer"
import { Header } from "@/components/landing/header"

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <h1 className="mb-8 text-4xl font-bold">Privacy Policy</h1>
          <div className="prose prose-stone dark:prose-invert max-w-none">
            <p className="lead">Last updated: {new Date().toLocaleDateString()}</p>
            <p>
              At IDEA2APP, accessible from https://idea2app.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by IDEA2APP and how we use it.
            </p>
            
            <h2>1. Information We Collect</h2>
            <p>
              We collect information you provide directly to us. For example, we collect information when you create an account, subscribe to our newsletter, request customer support, or otherwise communicate with us. The types of information we may collect include your name, email address, and any other information you choose to provide.
            </p>

            <h2>2. How We Use Your Information</h2>
            <p>
              We use the information we collect to:
            </p>
            <ul>
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>Send you technical notices, updates, security alerts, and support messages</li>
              <li>Respond to your comments, questions, and requests</li>
            </ul>

            <h2>3. Data Security</h2>
            <p>
              We use reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration, and destruction.
            </p>

            <h2>4. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at support@idea2app.com.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
