import { useEffect, useRef } from 'react';

const resumes = [
  { label: 'Data Engineering Résumé', file: 'Robert Mc Data Resume.docx', href: '/resumes/robert-mccray-data-resume.docx' },
  { label: 'Software Engineering Résumé', file: 'Robert Mc sftw Resume.docx', href: '/resumes/robert-mccray-software-resume.docx' },
];

export default function ResumeMenu({ className = '', label = 'Résumé' }: { className?: string; label?: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) menu.current.open = false;
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return <details ref={menu} className={'resume-menu ' + className}>
    <summary>{label} <span aria-hidden="true">⌄</span></summary>
    <div className="resume-options">
      {resumes.map(resume => <a key={resume.href} href={resume.href} download={resume.file} onClick={() => { if (menu.current) menu.current.open = false; }}>
        <span>{resume.label}<small>Word document · DOCX</small></span><span aria-hidden="true">↓</span>
      </a>)}
    </div>
  </details>;
}
