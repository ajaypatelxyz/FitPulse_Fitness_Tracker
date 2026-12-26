import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { Trash2, LogOut, AlertTriangle, X } from "lucide-react";

const VARIANTS = {
  danger: { Icon: Trash2 },
  logout: { Icon: LogOut },
  warning: { Icon: AlertTriangle },
};

export default function ConfirmModal({
  open,
  variant = "danger",
  title,
  message,
  detail,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onCancel?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  const { Icon } = VARIANTS[variant] || VARIANTS.danger;

  return createPortal(
    <div
      className="cfm-overlay"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="cfm-title"
      aria-describedby="cfm-desc"
      onMouseDown={onCancel}
    >
      <div
        className={`cfm-card cfm-${variant}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="cfm-close"
          aria-label="Close"
          onClick={onCancel}
        >
          <X size={17} />
        </button>

        <div className="cfm-icon-wrap">
          <div className="cfm-icon-ring" />
          <div className="cfm-icon">
            <Icon size={24} />
          </div>
        </div>

        <h3 id="cfm-title" className="cfm-title">
          {title}
        </h3>
        <p id="cfm-desc" className="cfm-msg">
          {message}
        </p>

        {detail && <div className="cfm-detail">{detail}</div>}

        <div className="cfm-actions">
          <button type="button" className="cfm-btn-cancel" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            type="button"
            className="cfm-btn-confirm"
            onClick={onConfirm}
          >
            <Icon size={15} />
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
