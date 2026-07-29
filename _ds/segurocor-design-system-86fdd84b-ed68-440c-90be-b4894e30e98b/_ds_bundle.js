/* @ds-bundle: {"format":4,"namespace":"SeguroCorDesignSystem_86fdd8","components":[{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"Badge","sourcePath":"components/data-display/Badge.jsx"},{"name":"Card","sourcePath":"components/data-display/Card.jsx"},{"name":"Tag","sourcePath":"components/data-display/Tag.jsx"},{"name":"Timeline","sourcePath":"components/data-display/Timeline.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/data-display/Avatar.jsx":"19fa01b401b2","components/data-display/Badge.jsx":"b29f969c01d0","components/data-display/Card.jsx":"3be859190394","components/data-display/Tag.jsx":"01608a4faeaf","components/data-display/Timeline.jsx":"aec2aff909b4","components/feedback/Alert.jsx":"f01918e235d1","components/feedback/Dialog.jsx":"fe1e8afe28e3","components/forms/Button.jsx":"d154e479f6a2","components/forms/Checkbox.jsx":"88b76d3e477c","components/forms/Input.jsx":"866823e9d429","components/forms/Radio.jsx":"6686e3783a47","components/forms/Select.jsx":"fe76513ef597","components/forms/Switch.jsx":"766ad7ae4739","components/navigation/Tabs.jsx":"6e8eca6edbaa"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SeguroCorDesignSystem_86fdd8 = window.SeguroCorDesignSystem_86fdd8 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/data-display/Avatar.jsx
try { (() => {
function Avatar({
  src,
  initials,
  size = 40,
  online
}) {
  return React.createElement('span', {
    style: {
      position: 'relative',
      display: 'inline-block',
      width: size,
      height: size
    }
  }, src ? React.createElement('img', {
    src,
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      objectFit: 'cover'
    }
  }) : React.createElement('span', {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: 'var(--blue-100)',
      color: 'var(--blue-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: 'var(--text-label)',
      fontFamily: 'var(--font-interface)'
    }
  }, initials), online !== undefined && React.createElement('span', {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: size * 0.28,
      height: size * 0.28,
      borderRadius: '50%',
      background: online ? 'var(--green-500)' : 'var(--neutral-400)',
      border: '2px solid #fff'
    }
  }));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Badge.jsx
try { (() => {
function Badge({
  label,
  tone = 'info'
}) {
  const tones = {
    info: {
      bg: 'var(--info-bg)',
      fg: 'var(--info-text)'
    },
    success: {
      bg: 'var(--success-bg)',
      fg: 'var(--success-text)'
    },
    warning: {
      bg: 'var(--warning-bg)',
      fg: 'var(--warning-text)'
    },
    pending: {
      bg: 'var(--pending-bg)',
      fg: 'var(--pending-text)'
    },
    error: {
      bg: 'var(--error-bg)',
      fg: 'var(--error-text)'
    }
  };
  const t = tones[tone] || tones.info;
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 24,
      padding: '0 10px',
      borderRadius: 'var(--radius-full)',
      background: t.bg,
      color: t.fg,
      font: 'var(--text-caption)',
      fontFamily: 'var(--font-interface)'
    }
  }, label);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Card.jsx
try { (() => {
function Card({
  variant = 'default',
  children,
  style
}) {
  const base = {
    background: '#fff',
    borderRadius: 'var(--radius-l)',
    border: '1px solid var(--color-border-default)',
    padding: 24
  };
  const variants = {
    default: {},
    premium: {
      padding: 32,
      boxShadow: 'var(--shadow-medium)',
      border: 'none'
    },
    small: {
      padding: 16,
      borderRadius: 'var(--radius-m)'
    }
  };
  return React.createElement('div', {
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Card.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Tag.jsx
try { (() => {
function Tag({
  label,
  onRemove
}) {
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 28,
      padding: '0 12px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--blue-50)',
      color: 'var(--blue-700)',
      font: 'var(--text-caption)',
      fontFamily: 'var(--font-interface)'
    }
  }, label, onRemove && React.createElement('span', {
    onClick: onRemove,
    style: {
      cursor: 'pointer'
    }
  }, '×'));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Timeline.jsx
try { (() => {
function Timeline({
  steps = [],
  currentIndex = 0
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-interface)'
    }
  }, steps.map((s, i) => {
    const done = i < currentIndex,
      current = i === currentIndex;
    const color = done ? 'var(--green-500)' : current ? 'var(--color-brand-primary)' : 'var(--neutral-300)';
    return React.createElement('div', {
      key: i,
      style: {
        display: 'flex',
        gap: 12
      }
    }, React.createElement('div', {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }
    }, React.createElement('div', {
      style: {
        width: 16,
        height: 16,
        borderRadius: '50%',
        background: color,
        flexShrink: 0
      }
    }), i < steps.length - 1 && React.createElement('div', {
      style: {
        width: 2,
        flex: 1,
        minHeight: 24,
        background: done ? 'var(--green-300)' : 'var(--neutral-200)'
      }
    })), React.createElement('div', {
      style: {
        paddingBottom: 24
      }
    }, React.createElement('div', {
      style: {
        font: 'var(--text-label)',
        color: current ? 'var(--color-brand-primary)' : 'var(--color-text-primary)'
      }
    }, s.label), s.detail && React.createElement('div', {
      style: {
        font: 'var(--text-body-s)',
        color: 'var(--color-text-secondary)'
      }
    }, s.detail)));
  }));
}
Object.assign(__ds_scope, { Timeline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Timeline.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function Alert({
  tone = 'info',
  title,
  children,
  onClose
}) {
  const tones = {
    info: {
      bg: 'var(--info-bg)',
      border: 'var(--info-border)',
      icon: 'var(--info-icon)',
      text: 'var(--info-text)'
    },
    success: {
      bg: 'var(--success-bg)',
      border: 'var(--success-border)',
      icon: 'var(--success-icon)',
      text: 'var(--success-text)'
    },
    warning: {
      bg: 'var(--warning-bg)',
      border: 'var(--warning-border)',
      icon: 'var(--warning-icon)',
      text: 'var(--warning-text)'
    },
    error: {
      bg: 'var(--error-bg)',
      border: 'var(--error-border)',
      icon: 'var(--error-icon)',
      text: 'var(--error-text)'
    },
    pending: {
      bg: 'var(--pending-bg)',
      border: 'var(--pending-border)',
      icon: 'var(--pending-icon)',
      text: 'var(--pending-text)'
    }
  };
  const t = tones[tone] || tones.info;
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 12,
      padding: 16,
      borderRadius: 'var(--radius-m)',
      background: t.bg,
      border: `1px solid ${t.border}`,
      fontFamily: 'var(--font-interface)'
    }
  }, React.createElement('span', {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: t.icon,
      marginTop: 6,
      flexShrink: 0
    }
  }), React.createElement('div', {
    style: {
      flex: 1
    }
  }, title && React.createElement('div', {
    style: {
      font: 'var(--text-label)',
      color: t.text,
      marginBottom: 2
    }
  }, title), React.createElement('div', {
    style: {
      font: 'var(--text-body-s)',
      color: t.text
    }
  }, children)), onClose && React.createElement('span', {
    onClick: onClose,
    style: {
      cursor: 'pointer',
      color: t.text
    }
  }, '×'));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  onClose,
  primaryAction,
  secondaryAction
}) {
  if (!open) return null;
  return React.createElement('div', {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(8,13,18,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10
    }
  }, React.createElement('div', {
    style: {
      background: '#fff',
      borderRadius: 'var(--radius-l)',
      padding: 24,
      width: 400,
      boxShadow: 'var(--shadow-high)',
      fontFamily: 'var(--font-interface)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12
    }
  }, React.createElement('div', {
    style: {
      font: 'var(--text-h5)',
      fontFamily: 'var(--font-brand)',
      color: 'var(--color-text-primary)'
    }
  }, title), React.createElement('span', {
    onClick: onClose,
    style: {
      cursor: 'pointer',
      color: 'var(--color-text-secondary)'
    }
  }, '×')), React.createElement('div', {
    style: {
      font: 'var(--text-body-s)',
      color: 'var(--color-text-secondary)',
      marginBottom: 20
    }
  }, children), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'flex-end'
    }
  }, secondaryAction && React.createElement('button', {
    onClick: secondaryAction.onClick,
    style: {
      height: 44,
      padding: '0 20px',
      borderRadius: 'var(--radius-m)',
      border: '1px solid var(--color-brand-primary)',
      background: '#fff',
      color: 'var(--color-brand-primary)',
      font: 'var(--text-button)',
      fontFamily: 'var(--font-brand)',
      cursor: 'pointer'
    }
  }, secondaryAction.label), primaryAction && React.createElement('button', {
    onClick: primaryAction.onClick,
    style: {
      height: 44,
      padding: '0 20px',
      borderRadius: 'var(--radius-m)',
      border: 'none',
      background: 'var(--color-brand-primary)',
      color: '#fff',
      font: 'var(--text-button)',
      fontFamily: 'var(--font-brand)',
      cursor: 'pointer'
    }
  }, primaryAction.label))));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function Button({
  variant = 'primary',
  size = 'default',
  disabled = false,
  icon = null,
  children,
  onClick,
  type = 'button'
}) {
  const heights = {
    small: 36,
    medium: 44,
    default: 48,
    large: 56
  };
  const h = heights[size] || 48;
  const base = {
    height: h,
    padding: '0 24px',
    borderRadius: 'var(--radius-m)',
    font: 'var(--text-button)',
    display: 'inline',
    alignItems: 'center',
    gap: 8,
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: '1px solid transparent',
    opacity: disabled ? 0.5 : 1,
    transition: 'background .15s ease, border-color .15s ease, color .15s ease',
    fontFamily: 'var(--font-brand)'
  };
  const variants = {
    primary: {
      background: 'var(--color-brand-primary)',
      color: '#fff'
    },
    secondary: {
      background: '#fff',
      color: 'var(--color-brand-primary)',
      border: '1px solid var(--color-brand-primary)'
    },
    tertiary: {
      background: 'transparent',
      color: 'var(--color-brand-primary)'
    },
    destructive: {
      background: 'var(--error-icon)',
      color: '#fff'
    },
    whatsapp: {
      background: 'var(--whatsapp-bg)',
      color: '#fff'
    }
  };
  const style = {
    ...base,
    ...variants[variant]
  };
  return React.createElement('button', {
    type,
    style,
    disabled,
    onClick
  }, icon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange,
  disabled = false
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-interface)',
      font: 'var(--text-body-m)',
      color: 'var(--color-text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, React.createElement('span', {
    style: {
      width: 20,
      height: 20,
      borderRadius: 'var(--radius-s)',
      border: checked ? 'none' : '1px solid var(--color-border-strong)',
      background: checked ? 'var(--color-brand-primary)' : '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, checked && React.createElement('span', {
    style: {
      color: '#fff',
      fontSize: 13,
      lineHeight: 1
    }
  }, '✓')), React.createElement('input', {
    type: 'checkbox',
    checked,
    onChange,
    disabled,
    style: {
      display: 'none'
    }
  }), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  helpText,
  error,
  state = 'default',
  value,
  onChange,
  type = 'text'
}) {
  const isError = state === 'error' || !!error;
  const borderColor = isError ? 'var(--error-border)' : state === 'focus' ? 'var(--blue-400)' : 'var(--color-border-default)';
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: 'var(--font-interface)',
      width: 280
    }
  }, label && React.createElement('label', {
    style: {
      font: 'var(--text-label)',
      color: 'var(--color-text-primary)'
    }
  }, label), React.createElement('input', {
    type,
    placeholder,
    value,
    onChange,
    disabled: state === 'disabled',
    style: {
      height: 48,
      padding: '0 16px',
      borderRadius: 'var(--radius-m)',
      border: `1px solid ${borderColor}`,
      font: 'var(--text-body-m)',
      outline: 'none',
      background: state === 'disabled' ? 'var(--neutral-100)' : '#fff',
      color: 'var(--color-text-primary)'
    }
  }), (helpText || error) && React.createElement('span', {
    style: {
      font: 'var(--text-caption)',
      color: isError ? 'var(--error-text)' : 'var(--color-text-secondary)'
    }
  }, error || helpText));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  name,
  checked,
  onChange,
  disabled = false
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-interface)',
      font: 'var(--text-body-m)',
      color: 'var(--color-text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, React.createElement('span', {
    style: {
      width: 20,
      height: 20,
      borderRadius: 'var(--radius-full)',
      border: `1px solid ${checked ? 'var(--color-brand-primary)' : 'var(--color-border-strong)'}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, checked && React.createElement('span', {
    style: {
      width: 10,
      height: 10,
      borderRadius: 'var(--radius-full)',
      background: 'var(--color-brand-primary)'
    }
  })), React.createElement('input', {
    type: 'radio',
    name,
    checked,
    onChange,
    disabled,
    style: {
      display: 'none'
    }
  }), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Selecione'
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: 'var(--font-interface)',
      width: 280
    }
  }, label && React.createElement('label', {
    style: {
      font: 'var(--text-label)',
      color: 'var(--color-text-primary)'
    }
  }, label), React.createElement('select', {
    value,
    onChange,
    style: {
      height: 48,
      padding: '0 16px',
      borderRadius: 'var(--radius-m)',
      border: '1px solid var(--color-border-default)',
      font: 'var(--text-body-m)',
      background: '#fff',
      color: 'var(--color-text-primary)'
    }
  }, React.createElement('option', {
    value: '',
    disabled: true
  }, placeholder), options.map((o, i) => React.createElement('option', {
    key: i,
    value: o.value ?? o
  }, o.label ?? o))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  onChange,
  disabled = false,
  label
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-interface)'
    }
  }, React.createElement('span', {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 40,
      height: 24,
      borderRadius: 'var(--radius-full)',
      background: checked ? 'var(--color-brand-primary)' : 'var(--neutral-300)',
      position: 'relative',
      transition: 'background .15s ease'
    }
  }, React.createElement('span', {
    style: {
      position: 'absolute',
      top: 2,
      left: checked ? 18 : 2,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#fff',
      transition: 'left .15s ease',
      boxShadow: 'var(--shadow-low)'
    }
  })), label && React.createElement('span', {
    style: {
      font: 'var(--text-body-m)',
      color: 'var(--color-text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  active,
  onChange
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 4,
      borderBottom: '1px solid var(--color-border-default)',
      fontFamily: 'var(--font-interface)'
    }
  }, tabs.map((t, i) => {
    const isActive = t.value === active;
    return React.createElement('div', {
      key: i,
      onClick: () => onChange && onChange(t.value),
      style: {
        padding: '12px 16px',
        cursor: 'pointer',
        font: 'var(--text-label)',
        color: isActive ? 'var(--color-brand-primary)' : 'var(--color-text-secondary)',
        borderBottom: isActive ? '2px solid var(--color-brand-primary)' : '2px solid transparent',
        marginBottom: -1
      }
    }, t.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Timeline = __ds_scope.Timeline;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
