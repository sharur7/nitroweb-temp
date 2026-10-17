"use client";

import React, { createContext, useContext, useState, useCallback } from 'react';

export type SdkLanguage = 'ts' | 'py';

interface SdkLanguageContextValue {
    language: SdkLanguage;
    setLanguage: (lang: SdkLanguage) => void;
}

const SdkLanguageContext = createContext<SdkLanguageContextValue>({
    language: 'ts',
    setLanguage: () => {},
});

export function SdkLanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<SdkLanguage>('ts');

    const setLanguage = useCallback((lang: SdkLanguage) => {
        setLanguageState(lang);
    }, []);

    return (
        <SdkLanguageContext.Provider value={{ language, setLanguage }}>
            {children}
        </SdkLanguageContext.Provider>
    );
}

export function useSdkLanguage() {
    return useContext(SdkLanguageContext);
}
