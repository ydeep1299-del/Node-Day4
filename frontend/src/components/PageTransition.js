import React, { useEffect, useState } from 'react';

export default function PageTransition({ children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(true), 30);
    return () => window.clearTimeout(timeout);
  }, []);

  return <div className={`page-transition ${visible ? 'page-transition--visible' : ''}`}>{children}</div>;
}
