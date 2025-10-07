import React, { useState } from 'react';
import CertificateDetailsDialog, { CertificateDetails } from './components/CertificateDetailsDialog';

const sample: CertificateDetails = {
  certificateCode: 'CERT-251001-9CVK2I',
  issueDate: '02/10/2025',
  txHash: '',
  metadataUri: 'ipfs://bafkreie34gv3dkirjf4mknwpvyqhadn25v6hlgziIz4zi2ebfqiacpzf5oea',
  networkName: 'SEPOLIA',
  studentName: 'Nguyễn Thành Cương',
  studentAddress: '0xA15B7E706e6Da463E7d63702147705e7bE722164',
  organizationName: 'StudyHub',
  organizationAddress: '0xDD8585206D511F17Ea82c5767FeA5f7805015f0E',
  courseName: 'Blockchain Development Fundamentals'
};

export default function App() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ padding: 24 }}>
      <h2>Preview</h2>
      <button className="button primary" onClick={() => setOpen(true)}>Open Dialog</button>
      <CertificateDetailsDialog open={open} onClose={() => setOpen(false)} details={sample} />
    </div>
  );
}
