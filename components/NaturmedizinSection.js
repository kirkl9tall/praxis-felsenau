'use client';
import { useState } from 'react';
import PrpLongevitySection from './PrpLongevitySection';
import NaturmedizinModal from './NaturmedizinModal';

export default function NaturmedizinSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <PrpLongevitySection onOpenModal={() => setModalOpen(true)} />
      {modalOpen && <NaturmedizinModal onClose={() => setModalOpen(false)} />}
    </>
  );
}
