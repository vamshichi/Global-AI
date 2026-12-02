
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import FormModal, { type FormType } from "@/components/FormModal";

interface RegistrationModalContextType {
  openForm: (type: Exclude<FormType, null>) => void;
  closeForm: () => void;
}

const RegistrationModalContext =
  createContext<RegistrationModalContextType | null>(null);

function getFormType(): FormType {
  const type = new URLSearchParams(window.location.search).get("type");

  if (type === "sponsor" || type === "delegate" || type === "speaker") {
    return type;
  }

  return null;
}

export function RegistrationModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeForm, setActiveForm] = useState<FormType>(null);

  // Read the URL when the website loads
  useEffect(() => {
    setActiveForm(getFormType());
  }, []);

  // Keep the modal in sync with browser Back / Forward
  useEffect(() => {
    const handlePopState = () => {
      setActiveForm(getFormType());
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const openForm = useCallback(
    (type: Exclude<FormType, null>) => {
      const params = new URLSearchParams(window.location.search);
      params.set("type", type);

      const newUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;

      window.history.pushState({ modal: true }, "", newUrl);
      setActiveForm(type);
    },
    []
  );

  const closeForm = useCallback(() => {
    const params = new URLSearchParams(window.location.search);
    params.delete("type");

    const query = params.toString();

    const newUrl = query
      ? `${window.location.pathname}?${query}${window.location.hash}`
      : `${window.location.pathname}${window.location.hash}`;

    window.history.replaceState({}, "", newUrl);
    setActiveForm(null);
  }, []);

  return (
    <RegistrationModalContext.Provider value={{ openForm, closeForm }}>
      {children}

      {/* The ONLY registration modal on the website */}
      <FormModal type={activeForm} onClose={closeForm} />
    </RegistrationModalContext.Provider>
  );
}

export function useRegistrationModal() {
  const context = useContext(RegistrationModalContext);

  if (!context) {
    throw new Error(
      "useRegistrationModal must be used inside RegistrationModalProvider"
    );
  }

  return context;
}
