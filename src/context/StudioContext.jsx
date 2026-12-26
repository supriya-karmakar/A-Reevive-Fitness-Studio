import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { ALL_SERVICES, PROGRAM_GROUPS } from '../data';
import TrialModal from '../components/TrialModal';
import Toast from '../components/Toast';

const StudioContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useStudio = () => useContext(StudioContext);

export function StudioProvider({ children }) {
  const [modal, setModal] = useState(null); // { service, time } while the booking modal is open
  const [toast, setToast] = useState({ text: '', visible: false });
  const toastTimer = useRef(null);
  const [program, setProgram] = useState({ groupId: 'equipment', serviceName: 'Modern Strength & Equipment' });

  const openTrialModal = useCallback((service = '', time = '') => setModal({ service, time }), []);
  const closeTrialModal = useCallback(() => setModal(null), []);

  const showToast = useCallback((text) => {
    setToast({ text, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3200);
  }, []);

  // Opening a group keeps the current service if it lives there, else picks the group's first
  const selectGroup = useCallback((groupId) => {
    setProgram((p) => {
      const group = PROGRAM_GROUPS.find((g) => g.id === groupId);
      const keep = group.services.some((s) => s.name === p.serviceName);
      return { groupId, serviceName: keep ? p.serviceName : group.services[0].name };
    });
  }, []);

  const selectService = useCallback((serviceName) => {
    setProgram((p) => (p.serviceName === serviceName ? p : { ...p, serviceName }));
  }, []);

  const jumpToService = useCallback((serviceName) => {
    const found = ALL_SERVICES.find((s) => s.name === serviceName);
    if (found) setProgram({ groupId: found.groupId, serviceName: found.name });
    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const value = { openTrialModal, showToast, jumpToService, program, selectGroup, selectService };

  return (
    <StudioContext.Provider value={value}>
      {children}
      {modal && (
        <TrialModal
          initialService={modal.service}
          initialTime={modal.time}
          onClose={closeTrialModal}
          onConfirmed={() => showToast('Opening WhatsApp with your trial details...')}
        />
      )}
      <Toast text={toast.text} visible={toast.visible} />
    </StudioContext.Provider>
  );
}
