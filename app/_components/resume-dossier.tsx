"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { trackEvent } from "./analytics";

const MASTER_CV_FILE = "/cv-resumes/PrathamDesaiCV.pdf";

const roleResumes = [
  {
    role: "AI / ML / CV Engineer",
    description: "Deep Learning, PyTorch, Computer Vision, GenAI & Clinical ML",
    file: "/cv-resumes/PrathamDesai AI-ML-CV Engineer Resume.pdf",
    downloadName: "PrathamDesai AI-ML-CV Engineer Resume.pdf",
  },
  {
    role: "Cybersecurity Engineer",
    description: "CBOM Analysis, Cryptographic Auditing, Network Defense & AppSec",
    file: "/cv-resumes/PrathamDesai Cybersecurity Resume.pdf",
    downloadName: "PrathamDesai Cybersecurity Resume.pdf",
  },
  {
    role: "Full Stack Engineer",
    description: "React 19, TypeScript, Node.js, FastAPI, PostgreSQL & Real-Time",
    file: "/cv-resumes/PrathamDesai Full Stack Engineer Resume.pdf",
    downloadName: "PrathamDesai Full Stack Engineer Resume.pdf",
  },
  {
    role: "Python Engineer",
    description: "FastAPI, Automation, Backend Architecture, PyTorch & Pipelines",
    file: "/cv-resumes/PrathamDesai Python Engineer Resume.pdf",
    downloadName: "PrathamDesai Python Engineer Resume.pdf",
  },
];

function DocumentIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 3m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z" />
      <path d="M9 7l6 0" />
      <path d="M9 11l6 0" />
      <path d="M9 15l4 0" />
    </svg>
  );
}

export function ResumeDossier() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <div className="bugle-action-strip">
        <a
          href={MASTER_CV_FILE}
          target="_blank"
          rel="noopener noreferrer"
          className="bugle-action-btn"
          onClick={() =>
            trackEvent("resume_action", {
              document_name: "Master Curriculum Vitae",
              document_type: "master_cv",
              action: "preview",
            })
          }
        >
          <DocumentIcon />
          <span>Storyline - CV</span>
        </a>
        <button
          type="button"
          className="bugle-action-btn"
          onClick={() => {
            trackEvent("resume_modal_opened");
            setIsOpen(true);
          }}
        >
          <DocumentIcon />
          <span>Case Studies - Résumé</span>
        </button>
      </div>

      {isOpen &&
        createPortal(
          <div
            className="bugle-modal-backdrop"
            onClick={() => setIsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bugle-dossier-title"
          >
            <div className="bugle-modal" onClick={(e) => e.stopPropagation()}>
              <div className="bugle-modal-header">
                <div>
                  <p className="folio rubric">Daily Bugle Personnel File</p>
                  <h2 id="bugle-dossier-title">Case Studies · Role Résumés</h2>
                </div>
                <button
                  type="button"
                  className="bugle-modal-close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close resume dossier"
                >
                  ✕
                </button>
              </div>

              <div className="bugle-modal-grid">
                {roleResumes.map((item) => (
                  <div className="bugle-modal-card" key={item.role}>
                    <div>
                      <h3>{item.role}</h3>
                      <p>{item.description}</p>
                    </div>
                    <div className="bugle-modal-actions">
                      <a
                        href={item.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bugle-modal-link"
                        onClick={() =>
                          trackEvent("resume_action", {
                            document_name: item.role,
                            document_type: "role_resume",
                            action: "preview",
                          })
                        }
                      >
                        Preview
                      </a>
                      <a
                        href={item.file}
                        download={item.downloadName}
                        className="bugle-modal-link"
                        onClick={() =>
                          trackEvent("resume_action", {
                            document_name: item.role,
                            document_type: "role_resume",
                            action: "download",
                          })
                        }
                      >
                        Download
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
