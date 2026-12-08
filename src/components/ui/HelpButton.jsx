import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CircleHelp, X } from 'lucide-react';

export default function HelpButton({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    dialogRef.current.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  const close = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button ref={triggerRef} type="button" aria-label={`Ajuda: ${title}`} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(true)} className="inline-flex shrink-0 items-center justify-center rounded-full p-2 text-[#086B43] hover:bg-[#E9F5EC] focus-visible:ring-2 focus-visible:ring-[#086B43]">
        <CircleHelp className="w-6 h-6" aria-hidden="true" />
      </button>
      {open && createPortal(
        <dialog ref={dialogRef} id={id} aria-labelledby={`${id}-title`} aria-describedby={`${id}-content`} onCancel={(event) => { event.preventDefault(); close(); }} onClose={close} onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
        }} className="fixed inset-0 m-auto w-[calc(100vw-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 text-[#26352E] shadow-2xl backdrop:bg-black/50">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h3 id={`${id}-title`} className="text-xl font-bold pt-2">{title}</h3>
            <button type="button" onClick={close} aria-label="Fechar ajuda" className="inline-flex items-center justify-center shrink-0 rounded-xl p-2 text-gray-600 hover:bg-gray-100"><X className="w-6 h-6" aria-hidden="true" /></button>
          </div>
          <div id={`${id}-content`} className="space-y-4 text-base leading-relaxed">{children}</div>
        </dialog>, document.body
      )}
    </>
  );
}
