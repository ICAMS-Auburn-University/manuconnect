'use client';

import { StrictMode, useEffect, useState } from 'react';
import { PartPreview } from '@/components/cad/STEPViewer/PartPreview';

export default function PreviewCheck() {
  const [file, setFile] = useState('cube.step');
  const [visible, setVisible] = useState(true);
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(window.location.origin), []);
  return <StrictMode><div className="w-full max-w-xl">
    <button onClick={() => setFile(file === 'cube.step' ? 'cube2.step' : 'cube.step')}>Switch part</button>
    <button onClick={() => setVisible(!visible)}>Toggle preview</button>
    {visible && origin && <PartPreview storagePath={`${origin}/sign-in/preview-check/fixture/${file}`} name={file} />}
  </div></StrictMode>;
}