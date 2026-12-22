'use client'

import React, { useState } from 'react'

export const ViewSiteLink: React.FC = () => {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      style={{
        marginTop: '16px',
        paddingTop: '14px',
        borderTop: '1px solid var(--theme-elevation-150)',
      }}
    >
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          width: '100%',
          padding: '8px 12px',
          borderRadius: 'var(--style-radius-s, 4px)',
          border: '1px solid var(--theme-elevation-200)',
          backgroundColor: hovered ? 'var(--theme-elevation-150)' : 'var(--theme-elevation-100)',
          color: 'var(--theme-text)',
          fontSize: '13px',
          fontWeight: 500,
          textDecoration: 'none',
          transition: 'background-color 150ms ease',
        }}
      >
        <span>Lihat Website</span>
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
      </a>
    </div>
  )
}
