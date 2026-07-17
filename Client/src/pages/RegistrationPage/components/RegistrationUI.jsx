import React, { useRef } from 'react';
import { FiCheckCircle, FiLock, FiLoader, FiAlertCircle, FiChevronDown } from 'react-icons/fi';
import { STEPS } from './RegistrationConstants';

export const FieldError = ({ msg }) =>
    msg ? (
        <p className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
            <FiAlertCircle size={12} /> {msg}
        </p>
    ) : null;

export const InputWrapper = ({ label, required: req, children }) => (
    <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold" style={{ color: '#166534' }}>
            {label} {req && <span className="text-red-500">*</span>}
        </label>
        {children}
    </div>
);

export const StyledInput = React.forwardRef(({ icon: Icon, error, className = '', ...props }, ref) => (
    <div className="relative">
        {Icon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" style={{ pointerEvents: 'none' }}>
                <Icon size={16} />
            </span>
        )}
        <input
            ref={ref}
            {...props}
            className={`w-full ${Icon ? 'pl-9' : 'pl-3'} pr-3 py-2.5 rounded-xl text-sm text-gray-800 outline-none transition-all duration-200 ${className}`}
            style={{
                border: error ? '1.5px solid #f87171' : '1.5px solid #d1d5db',
                background: props.readOnly ? 'rgba(240,253,244,0.7)' : 'rgba(255,255,255,0.9)',
                boxShadow: 'none',
                ...props.style,
            }}
            onFocus={e => {
                if (!props.readOnly) {
                    e.target.style.borderColor = '#10b981';
                    e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.12)';
                }
            }}
            onBlur={e => {
                if (!error) e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
            }}
        />
    </div>
));
StyledInput.displayName = 'StyledInput';

export const StyledSelect = React.forwardRef(({ icon: Icon, error, children, ...props }, ref) => (
    <div className="relative">
        {Icon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" style={{ pointerEvents: 'none', zIndex: 1 }}>
                <Icon size={16} />
            </span>
        )}
        <select
            ref={ref}
            {...props}
            className={`w-full ${Icon ? 'pl-9' : 'pl-3'} pr-8 py-2.5 rounded-xl text-sm text-gray-800 outline-none transition-all duration-200 appearance-none`}
            style={{
                border: error ? '1.5px solid #f87171' : '1.5px solid #d1d5db',
                background: 'rgba(255,255,255,0.9)',
            }}
            onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.12)'; }}
            onBlur={e => { if (!error) e.target.style.borderColor = '#d1d5db'; e.target.style.boxShadow = 'none'; }}
        >
            {children}
        </select>
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <FiChevronDown size={16} />
        </span>
    </div>
));
StyledSelect.displayName = 'StyledSelect';

export const SectionCard = ({ title, icon: Icon, subtitle, children, disabled, unlocked }) => (
    <div
        className="rounded-2xl overflow-hidden transition-all duration-500"
        style={{
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(16px)',
            border: unlocked ? '1.5px solid rgba(16,185,129,0.35)' : '1.5px solid rgba(209,213,219,0.6)',
            boxShadow: unlocked
                ? '0 4px 24px rgba(22,101,52,0.1), 0 1px 6px rgba(16,185,129,0.08)'
                : '0 2px 8px rgba(0,0,0,0.06)',
            opacity: disabled ? 0.55 : 1,
            pointerEvents: disabled ? 'none' : 'auto',
        }}
    >
        <div
            className="px-6 py-4 flex items-center gap-3"
            style={{
                background: unlocked
                    ? 'linear-gradient(135deg,rgba(22,101,52,0.08) 0%,rgba(16,185,129,0.06) 100%)'
                    : 'rgba(249,250,251,0.8)',
                borderBottom: '1px solid rgba(229,231,235,0.6)',
            }}
        >
            <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                    background: unlocked
                        ? 'linear-gradient(135deg,#166534,#10b981)'
                        : 'linear-gradient(135deg,#9ca3af,#d1d5db)',
                }}
            >
                <Icon size={16} className="text-white" />
            </div>
            <div>
                <h3 className="font-bold text-sm" style={{ color: unlocked ? '#166534' : '#6b7280' }}>{title}</h3>
                {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
            </div>
            {unlocked && (
                <span className="ml-auto flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <FiCheckCircle size={11} /> Active
                </span>
            )}
            {disabled && (
                <span className="ml-auto flex items-center gap-1 text-xs font-medium text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
                    <FiLock size={11} /> Locked
                </span>
            )}
        </div>
        <div className="p-6">{children}</div>
    </div>
);

export const ActionButton = ({ children, onClick, type = 'button', loading, disabled, variant = 'primary', className = '' }) => {
    const base = 'flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 focus:outline-none';
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`${base} ${className} disabled:opacity-60 disabled:cursor-not-allowed`}
            style={
                variant === 'primary'
                    ? { background: 'linear-gradient(135deg,#166534,#10b981)', color: 'white', boxShadow: '0 2px 8px rgba(22,101,52,0.2)' }
                    : { borderColor: '#10b981', border: '2px solid #10b981', color: '#166534', background: 'white' }
            }
        >
            {loading ? <FiLoader className="animate-spin" size={16} /> : children}
        </button>
    );
};

export const ProgressBar = ({ currentStep, vertical = false }) => {
    if (vertical) {
        return (
            <div className="w-full pl-2">
                <div className="relative flex flex-col gap-10">
                    {/* Background Line */}
                    <div className="absolute top-4 bottom-4 left-[15px] w-0.5 bg-gray-300 z-0" />
                    {/* Active Progress Line */}
                    <div
                        className="absolute top-4 left-[15px] w-0.5 z-0 transition-all duration-700"
                        style={{
                            height: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%`,
                            background: 'linear-gradient(180deg,#166534,#10b981)',
                        }}
                    />
                    {STEPS.map(step => {
                        const done = step.id < currentStep;
                        const active = step.id === currentStep;
                        return (
                            <div key={step.id} className="flex items-center gap-4 z-10">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border-2 bg-white"
                                    style={{
                                        background: done ? 'linear-gradient(135deg,#166534,#10b981)' : 'white',
                                        borderColor: done || active ? '#10b981' : '#d1d5db',
                                        color: done ? 'white' : active ? '#166534' : '#9ca3af',
                                        boxShadow: active ? '0 0 0 3px rgba(16,185,129,0.2)' : 'none',
                                        flexShrink: 0
                                    }}
                                >
                                    {done ? <FiCheckCircle size={14} /> : step.id}
                                </div>
                                <span
                                    className="text-sm font-semibold"
                                    style={{ color: active ? '#166534' : done ? '#10b981' : '#9ca3af' }}
                                >
                                    {step.label}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }

    return (
        <div className="w-full mb-8">
            <div className="flex items-center justify-between relative">
                <div className="absolute left-0 right-0 top-4 h-0.5 bg-gray-200 z-0" />
                <div
                    className="absolute left-0 top-4 h-0.5 z-0 transition-all duration-700"
                    style={{
                        width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%`,
                        background: 'linear-gradient(90deg,#166534,#10b981)',
                    }}
                />
                {STEPS.map(step => {
                    const done = step.id < currentStep;
                    const active = step.id === currentStep;
                    return (
                        <div key={step.id} className="flex flex-col items-center gap-1.5 z-10 bg-transparent">
                            <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border-2 bg-white"
                                style={{
                                    background: done ? 'linear-gradient(135deg,#166534,#10b981)' : 'white',
                                    borderColor: done || active ? '#10b981' : '#d1d5db',
                                    color: done ? 'white' : active ? '#166534' : '#9ca3af',
                                    boxShadow: active ? '0 0 0 3px rgba(16,185,129,0.2)' : 'none',
                                }}
                            >
                                {done ? <FiCheckCircle size={14} /> : step.id}
                            </div>
                            <span
                                className="text-[10px] font-semibold text-center hidden sm:block leading-tight max-w-[72px]"
                                style={{ color: active ? '#166534' : done ? '#10b981' : '#9ca3af' }}
                            >
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export const ImageUploadCard = ({ title, icon: Icon, accept, minKB, maxKB, preview, onChange, error }) => {
    const inputRef = useRef();
    const handleFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const sizeKB = file.size / 1024;
        if (!['image/jpeg', 'image/jpg'].includes(file.type)) {
            onChange(null, 'Only JPG/JPEG format is accepted.');
            return;
        }
        if (sizeKB < minKB || sizeKB > maxKB) {
            onChange(null, `File size must be between ${minKB} KB and ${maxKB} KB.`);
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => onChange(file, null, ev.target.result);
        reader.readAsDataURL(file);
    };

    return (
        <div
            className="rounded-xl p-5 border-2 border-dashed transition-all duration-200 cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/30"
            style={{ borderColor: error ? '#f87171' : preview ? '#10b981' : '#d1d5db' }}
            onClick={() => inputRef.current.click()}
        >
            <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={handleFile} />
            <div className="flex flex-col items-center gap-3 text-center">
                {preview ? (
                    <div className="relative">
                        <img src={preview} alt="preview" className="w-24 h-24 object-cover rounded-xl border-2 border-emerald-400 shadow" />
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                            <FiCheckCircle size={12} className="text-white" />
                        </div>
                    </div>
                ) : (
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.08)' }}>
                        <Icon size={28} style={{ color: '#10b981' }} />
                    </div>
                )}
                <div>
                    <p className="font-semibold text-sm" style={{ color: '#166534' }}>{title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">JPG/JPEG • {minKB}–{maxKB} KB</p>
                    <p className="text-xs text-emerald-600 font-medium mt-1">
                        {preview ? 'Click to change' : 'Click to upload'}
                    </p>
                </div>
            </div>
            {error && <FieldError msg={error} />}
        </div>
    );
};

export const SkeletonField = () => (
    <div className="animate-pulse flex flex-col gap-1.5">
        <div className="h-3 w-24 bg-gray-200 rounded" />
        <div className="h-10 w-full bg-gray-200 rounded-xl" />
    </div>
);
