import React from "react";
import "./business-section.scss";
import orb from "../../assets/orb.svg";

const BusinessSection: React.FC = () => {
  return (
    <section className="business-section">
      <div className="container">
        <div className="business-grid">
          {/* LEFT */}
          <div className="left">
            <p className="eyebrow">Your Business Pays Are Now</p>
            <h2>Faster and Secure</h2>

            <div className="visual">
              {/* Replace with SVG / Lottie / Image */}
              <img src={orb} alt="Visual Orb" className="rotate-wave" />
            </div>

            <div className="suite">
              <h3>
                Our Intelligent <br /> Financial Suite
              </h3>
              <p className="desc">
                Tools that accelerate every step of your financial workflow.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="right">
            {/* STATS */}
            <div className="stats">
              <div className="stat">
                <h3 className="gradient-text-2">11.5M+</h3>
                <p>Transactions processed monthly</p>
              </div>

              <div className="stat">
                <h3 className="gradient-text-3">99.9%</h3>
                <p>Platform uptime and reliability</p>
              </div>

              <div className="stat">
                <h3 className="gradient-text-4">
                  70% <span>Faster</span>
                </h3>
                <p>Merchant onboarding with AI automation</p>
              </div>
            </div>

            {/* FEATURES */}
            <div className="features">
              <div className="feature">
                <h4 className="blue">AI Banking</h4>
                <p>
                  Smart, automated digital banking for businesses. Instant
                  onboarding, intelligent insights, and real-time account
                  operations.
                </p>
                <h5>
                  <span className="meta blue">3,969</span> transactions per
                  second
                </h5>
              </div>

              <div className="feature">
                <h4 className="yellow">Payments</h4>
                <p>
                  Fast, secure, and scalable payment infrastructure. Send and
                  receive money globally with ease.
                </p>
                <span className="meta blue">1,675 validator nodes</span>
              </div>

              <div className="feature">
                <h4 className="green">Merchant Onboarding</h4>
                <p>
                  Frictionless onboarding for merchants at any scale. Automated
                  KYC and risk assessments done in minutes.
                </p>
              </div>

              <div className="feature">
                <h4 className="purple">Payouts</h4>
                <p>
                  Bulk, automated payouts built for high-volume businesses.
                  Reliable, trackable, and compliant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessSection;
