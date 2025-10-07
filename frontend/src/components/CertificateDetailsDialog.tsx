import React, { useMemo, useRef, useState } from 'react';
import { toPng } from 'html-to-image';

export type CertificateDetails = {
  certificateCode: string;
  issueDate: string; // dd/mm/yyyy
  txHash?: string;
  metadataUri?: string;
  networkName: string; // e.g., SEPOLIA
  studentName: string;
  studentAddress: string;
  organizationName: string;
  organizationAddress: string;
  courseName: string;
};

export type CertificateDetailsDialogProps = {
  open: boolean;
  onClose: () => void;
  details: CertificateDetails;
};

function useClipboard() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };
  return { copied, copy } as const;
}

export default function CertificateDetailsDialog({ open, onClose, details }: CertificateDetailsDialogProps) {
  const { copy, copied } = useClipboard();
  const imageRef = useRef<HTMLDivElement>(null);

  const networkBadge = useMemo(() => (
    <span className="badge">
      <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--success)' }} />
      {details.networkName}
    </span>
  ), [details.networkName]);

  const handleDownloadImage = async () => {
    if (!imageRef.current) return;
    const dataUrl = await toPng(imageRef.current, { pixelRatio: 2, cacheBust: true, backgroundColor: '#ffffff' });
    const link = document.createElement('a');
    link.download = `${details.certificateCode}.png`;
    link.href = dataUrl;
    link.click();
  };

  const onCopy = (value?: string) => value && copy(value);

  if (!open) return null;
  return (
    <div className="dialog-backdrop" role="dialog" aria-modal="true">
      <div className="dialog" ref={imageRef}>
        <div className="dialog-header">
          <div className="dialog-title">Certificate Details</div>
          <button className="copy-btn" aria-label="Close" onClick={onClose}>✕</button>
        </div>
        <div className="divider" />

        <section className="section">
          <h3 className="section-title">⭐ Certificate Information</h3>
          <div className="grid">
            <div>
              <div className="label">Certificate Code</div>
              <div className="value">{details.certificateCode}</div>
            </div>
            <div>
              <div className="label">Issue Date</div>
              <div className="value">{details.issueDate}</div>
            </div>
          </div>
          <div style={{ height: 10 }} />
          <div>
            <div className="label">Transaction Hash</div>
            <div className="row">
              <input className="input" value={details.txHash || ''} readOnly />
              <button className="copy-btn" onClick={() => onCopy(details.txHash)}>{copied ? 'Copied' : '⧉'}</button>
            </div>
          </div>
          <div style={{ height: 10 }} />
          <div>
            <div className="label">Metadata</div>
            <div className="row">
              <input className="input" value={details.metadataUri || ''} readOnly />
              <button className="copy-btn" onClick={() => onCopy(details.metadataUri)}>{copied ? 'Copied' : '⧉'}</button>
            </div>
          </div>
          <div style={{ height: 10 }} />
          <div>
            <div className="label">Blockchain Network</div>
            {networkBadge}
          </div>
        </section>

        <div style={{ height: 12 }} />

        <section className="section">
          <h3 className="section-title">👤 Student Information</h3>
          <div className="grid">
            <div>
              <div className="label">Student Name</div>
              <div className="value">{details.studentName}</div>
            </div>
            <div>
              <div className="label">Student Address</div>
              <div className="value" style={{ wordBreak: 'break-all' }}>{details.studentAddress}</div>
            </div>
          </div>
        </section>

        <div style={{ height: 12 }} />

        <section className="section">
          <h3 className="section-title">🏢 Issuing Organization</h3>
          <div className="grid">
            <div>
              <div className="label">Organization Name</div>
              <div className="value">{details.organizationName}</div>
            </div>
            <div>
              <div className="label">Organization Address</div>
              <div className="value" style={{ wordBreak: 'break-all' }}>{details.organizationAddress}</div>
            </div>
          </div>
        </section>

        <div style={{ height: 12 }} />

        <section className="section">
          <h3 className="section-title">📚 Course Information</h3>
          <div>
            <div className="label">Course Name</div>
            <div className="value">{details.courseName}</div>
          </div>
        </section>

        <div className="footer">
          <button className="button download" onClick={handleDownloadImage}>
            <span>⬇</span> <span>Download Image</span>
          </button>
          <button className="button primary" onClick={onClose}>OK</button>
        </div>
      </div>
    </div>
  );
}
