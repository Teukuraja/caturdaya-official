'use client'

import { FieldError, FieldLabel, useField } from '@payloadcms/ui'
import type { TextFieldClientProps } from 'payload'
import React from 'react'

type ColorPreset = {
  label: string
  hex: string
}

const PRESETS_BY_FIELD: Record<string, readonly ColorPreset[]> = {
  customAccentColor: [
    { label: 'Bara Oranye', hex: '#EA580C' },
    { label: 'Merah Caturdaya', hex: '#DC2626' },
    { label: 'Biru Industrial', hex: '#1D4ED8' },
    { label: 'Amber Kiln', hex: '#D97706' },
    { label: 'Teal Baja', hex: '#0F766E' },
    { label: 'Merah Bata', hex: '#B91C1C' },
  ],
  customDarkColor: [
    { label: 'Arang Default', hex: '#1C1917' },
    { label: 'Slate Industrial', hex: '#0F172A' },
    { label: 'Zinc Gelap', hex: '#18181B' },
    { label: 'Abu Grafit', hex: '#1F2937' },
    { label: 'Besi Hangat', hex: '#292524' },
    { label: 'Biru Malam', hex: '#172554' },
  ],
  customSurfaceColor: [
    { label: 'Krem Bara', hex: '#F5F0EA' },
    { label: 'Abu Hangat', hex: '#F8F7F6' },
    { label: 'Slate Terang', hex: '#F1F5F9' },
    { label: 'Zinc Netral', hex: '#F4F4F5' },
    { label: 'Kertas Gading', hex: '#FAF7F2' },
    { label: 'Kabut Baja', hex: '#EEF2F6' },
  ],
}

const DEFAULT_PRESETS: readonly ColorPreset[] = [
  { label: 'Bara Oranye', hex: '#EA580C' },
  { label: 'Merah Caturdaya', hex: '#DC2626' },
  { label: 'Biru Industrial', hex: '#1D4ED8' },
  { label: 'Arang', hex: '#1C1917' },
  { label: 'Krem Bara', hex: '#F5F0EA' },
]

const HEX_6_RE = /^#[0-9A-Fa-f]{6}$/

function getValidPickerHex(raw: string, fallback: string): string {
  const trimmed = raw.trim()
  if (HEX_6_RE.test(trimmed)) return trimmed.toUpperCase()
  if (HEX_6_RE.test(fallback)) return fallback.toUpperCase()
  return '#EA580C'
}

export const ColorPickerField: React.FC<TextFieldClientProps> = ({ field, path, readOnly }) => {
  const { value, setValue, showError, errorMessage, disabled } = useField<string>({ path })

  const isDisabled = Boolean(readOnly || disabled)
  const presets = PRESETS_BY_FIELD[field.name] ?? DEFAULT_PRESETS
  const fallbackHex = presets[0]?.hex ?? '#EA580C'
  const rawValue = typeof value === 'string' ? value : ''
  const pickerHex = getValidPickerHex(rawValue, fallbackHex)
  const normalizedActive = rawValue.trim().toUpperCase()
  const inputId = `field-${path.replace(/\./g, '__')}`

  const handleTextChange = (next: string) => {
    const cleaned = next.replace(/\s+/g, '')
    setValue(cleaned)
  }

  const handleTextBlur = () => {
    const trimmed = rawValue.trim()
    if (!trimmed) return
    const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`
    if (HEX_6_RE.test(withHash)) {
      setValue(withHash.toUpperCase())
    }
  }

  const handlePickerChange = (nextHex: string) => {
    setValue(nextHex.toUpperCase())
  }

  return (
    <div
      className={`field-type text${showError ? ' error' : ''}`}
      style={{ marginBottom: 'var(--spacing-field, 1.25rem)' }}
    >
      <FieldLabel htmlFor={inputId} label={field.label} required={field.required} />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginTop: '6px',
        }}
      >
        <label
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '40px',
            flexShrink: 0,
            borderRadius: 'var(--style-radius-s, 4px)',
            border: '1px solid var(--theme-elevation-200)',
            backgroundColor: pickerHex,
            cursor: isDisabled ? 'not-allowed' : 'pointer',
            overflow: 'hidden',
          }}
          title={`Pilih warna (${pickerHex})`}
        >
          <input
            type="color"
            value={pickerHex}
            disabled={isDisabled}
            aria-label={`Pemilih warna visual untuk ${typeof field.label === 'string' ? field.label : field.name}`}
            onChange={(e) => handlePickerChange(e.target.value)}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: 0,
              cursor: isDisabled ? 'not-allowed' : 'pointer',
              border: 'none',
              padding: 0,
            }}
          />
        </label>

        <input
          id={inputId}
          type="text"
          value={rawValue}
          disabled={isDisabled}
          placeholder={fallbackHex}
          maxLength={7}
          spellCheck={false}
          autoComplete="off"
          onChange={(e) => handleTextChange(e.target.value)}
          onBlur={handleTextBlur}
          style={{
            height: '40px',
            width: '140px',
            padding: '0 12px',
            borderRadius: 'var(--style-radius-s, 4px)',
            border: showError
              ? '1px solid var(--theme-error-500)'
              : '1px solid var(--theme-elevation-150)',
            backgroundColor: 'var(--theme-input-bg)',
            color: 'var(--theme-text)',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            fontSize: '13px',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        />
      </div>

      <div
        role="group"
        aria-label="Warna preset tema"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '10px',
        }}
      >
        {presets.map((preset) => {
          const isSelected = normalizedActive === preset.hex.toUpperCase()
          return (
            <button
              key={preset.hex}
              type="button"
              disabled={isDisabled}
              title={`${preset.label} (${preset.hex})`}
              onClick={() => setValue(preset.hex.toUpperCase())}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px 4px 6px',
                borderRadius: 'var(--style-radius-s, 4px)',
                border: isSelected
                  ? '1px solid var(--theme-text)'
                  : '1px solid var(--theme-elevation-150)',
                backgroundColor: isSelected
                  ? 'var(--theme-elevation-150)'
                  : 'var(--theme-elevation-50)',
                color: 'var(--theme-text)',
                fontSize: '12px',
                lineHeight: 1.3,
                cursor: isDisabled ? 'not-allowed' : 'pointer',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  width: '14px',
                  height: '14px',
                  borderRadius: '3px',
                  backgroundColor: preset.hex,
                  border: '1px solid rgba(0, 0, 0, 0.2)',
                  flexShrink: 0,
                }}
              />
              <span>{preset.label}</span>
            </button>
          )
        })}
      </div>

      <FieldError path={path} showError={showError} message={errorMessage} />
    </div>
  )
}
