import React, { useEffect, useState } from 'react';
import { useTechnician } from '../context/useTechnician';
import type { Technician } from '../context/TechnicianContext';
import './TechnicianPicker.css';

type TechFull = Technician & {
  serviceTypes?: string;
  experience?: string | number;
  address?: string;
  panCardImage?: string;
  citizenshipImage1?: string;
  citizenshipImage2?: string;
};

interface Props {
  onSelect: (t: Technician | null) => void;
  selected: Technician | null;
}

const getImageUrl = (value?: string) => {
  if (!value) return '';
  if (value.startsWith('http') || value.startsWith('data:image')) return value;
  return `http://localhost:5000/${value.replace(/^\/+/, '')}`;
};

const TechnicianPicker: React.FC<Props> = ({ onSelect, selected }) => {
  const { technicians, loading, error, fetchTechnicians } = useTechnician();
  const [viewingTech, setViewingTech] = useState<TechFull | null>(null);

  useEffect(() => {
    fetchTechnicians();
  }, [fetchTechnicians]);

  const handleSelectFromModal = (t: TechFull) => {
    onSelect(t);
    setViewingTech(null);
  };

  if (loading) {
    return (
      <div className="tp-loading">
        <div className="tp-spinner" />
        <p>Loading available technicians...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tp-error">
        <p>
          Could not load technicians.{' '}
          <button onClick={fetchTechnicians}>Retry</button>
        </p>
      </div>
    );
  }

  if (technicians.length === 0) {
    return (
      <div className="tp-empty">
        <p>No technicians available right now.</p>
      </div>
    );
  }

  return (
    <>
      <div className="tp-wrapper">
        <h3 className="tp-heading">Choose Technician</h3>
        <p className="tp-sub">Select a technician for your booking.</p>

        <div className="tp-grid">
          {(technicians as TechFull[]).map((t) => {
            const isSelected = selected?.id === t.id;

            return (
              <div
                key={t.id}
                className={`tp-card ${isSelected ? 'tp-card-selected' : ''}`}
              >
                {isSelected && <span className="tp-you">YOU</span>}

                <div className="tp-card-top">
                  <div className="tp-avatar">
                    {t.name?.charAt(0).toUpperCase() || 'T'}
                  </div>

                  <div className="tp-person">
                    <p className="tp-name">{t.name}</p>
                    <p className="tp-email">{t.email || 'No email available'}</p>
                  </div>
                </div>

                <div className="tp-card-summary">
                  <div>
                    <p className="tp-label">PHONE</p>
                    <p className="tp-value">{t.phone || '-'}</p>
                  </div>

                  <div>
                    <p className="tp-label">STATUS</p>
                    <p className="tp-status">ACTIVE</p>
                  </div>
                </div>

                <button
                  className="tp-details-btn"
                  type="button"
                  onClick={() => setViewingTech(t)}
                >
                  Click to view full details →
                </button>
              </div>
            );
          })}
        </div>

        {selected && (
          <p className="tp-selected-msg">
            You selected <strong>{selected.name}</strong>.
            <button className="tp-clear" onClick={() => onSelect(null)}>
              Clear
            </button>
          </p>
        )}
      </div>

      {viewingTech && (
        <div className="tp-modal-overlay" onClick={() => setViewingTech(null)}>
          <div className="tp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tp-modal-header">
              <h2>Technician Details</h2>
              <button onClick={() => setViewingTech(null)}>×</button>
            </div>

            <div className="tp-modal-body">
              <div className="tp-profile">
                <div className="tp-profile-avatar">
                  {viewingTech.name?.charAt(0).toUpperCase() || 'T'}
                </div>

                <div>
                  <h3>{viewingTech.name}</h3>
                  <p>{viewingTech.email || 'No email available'}</p>
                  <span>ACTIVE</span>
                </div>
              </div>

              <div className="tp-section">
                <p className="tp-section-title">Contact Information</p>

                <div className="tp-info-grid">
                  <div>
                    <p className="tp-label">PHONE</p>
                    <p className="tp-value">{viewingTech.phone || '-'}</p>
                  </div>

                  <div>
                    <p className="tp-label">EMAIL</p>
                    <p className="tp-value tp-email">
                      {viewingTech.email || '-'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="tp-section">
                <p className="tp-section-title">Professional Details</p>

                <div className="tp-info-grid">
                  <div>
                    <p className="tp-label">SERVICE TYPES</p>
                    <p className="tp-green">{viewingTech.serviceTypes || '-'}</p>
                  </div>

                  <div>
                    <p className="tp-label">EXPERIENCE</p>
                    <p className="tp-value">
                      {viewingTech.experience ? `${viewingTech.experience} years` : '-'}
                    </p>
                  </div>

                  <div className="tp-full">
                    <p className="tp-label">ADDRESS</p>
                    <p className="tp-value">{viewingTech.address || '-'}</p>
                  </div>
                </div>
              </div>

              {(viewingTech.panCardImage ||
                viewingTech.citizenshipImage1 ||
                viewingTech.citizenshipImage2) && (
                <div className="tp-section">
                  <p className="tp-section-title">Verification Documents</p>

                  <div className="tp-docs">
                    {getImageUrl(viewingTech.panCardImage) && (
                      <div className="tp-document">
                        <span>PAN</span>
                        <img
                          src={getImageUrl(viewingTech.panCardImage)}
                          alt="PAN"
                          onClick={() =>
                            window.open(getImageUrl(viewingTech.panCardImage), '_blank')
                          }
                        />
                      </div>
                    )}

                    {getImageUrl(viewingTech.citizenshipImage1) && (
                      <div className="tp-document">
                        <span>CITIZENSHIP FRONT</span>
                        <img
                          src={getImageUrl(viewingTech.citizenshipImage1)}
                          alt="Citizenship front"
                          onClick={() =>
                            window.open(getImageUrl(viewingTech.citizenshipImage1), '_blank')
                          }
                        />
                      </div>
                    )}

                    {getImageUrl(viewingTech.citizenshipImage2) && (
                      <div className="tp-document">
                        <span>CITIZENSHIP BACK</span>
                        <img
                          src={getImageUrl(viewingTech.citizenshipImage2)}
                          alt="Citizenship back"
                          onClick={() =>
                            window.open(getImageUrl(viewingTech.citizenshipImage2), '_blank')
                          }
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="tp-modal-actions">
                <button
                  className={`tp-select-btn ${
                    selected?.id === viewingTech.id ? 'tp-select-btn-selected' : ''
                  }`}
                  onClick={() => handleSelectFromModal(viewingTech)}
                >
                  {selected?.id === viewingTech.id
                    ? 'Already Selected'
                    : `Select ${viewingTech.name}`}
                </button>

                <button className="tp-close-btn" onClick={() => setViewingTech(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TechnicianPicker;
