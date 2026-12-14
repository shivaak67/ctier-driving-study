import React from "react";
import { motion } from "framer-motion";

const registrationUrl =
  "/book";

export function Participants() {
  return (
    <section
      id="participants"
      className="page active"
      aria-labelledby="participants-title"
    >
      <div className="container section-block">
        <p className="eyebrow">JOIN THE STUDY</p>
        <h1 className="page-title" id="participants-title">
          Participant registration.
        </h1>
        <p className="lead">Help us understand the driving experience.</p>
        <div className="registration-layout study-registration">
          <div className="form-card registration-intro">
            <h2>Register for a driving session</h2>
            <p>
              Choose an available appointment and enter your details on the same form.
            </p>
            <p>
              <strong>Please allow 2 hours for your visit.</strong>
            </p>
            <p>
              The simulation takes about 90 minutes, including 75 minutes of
              driving. The remaining 15 minutes cover countdowns, traffic
              loading, and transitions between runs.
            </p>
            <motion.a
              className="button primary"
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
            >
              Register for the study
            </motion.a>
            <p className="fine-print">
              Your registration is shared privately with the study team.
              Registration does not replace the study consent process.
            </p>
          </div>
          <aside
            className="register-card registration-qr"
            aria-labelledby="scan-title"
          >
            <h2 id="scan-title">Scan to register</h2>
            <a
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the study registration form"
            >
              <img
                src="assets/registration-qr.svg"
                alt="QR code linking to the C-TIER study registration form"
                width="240"
                height="240"
              />
            </a>
            <p className="muted">Use your phone’s camera to open the form.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
