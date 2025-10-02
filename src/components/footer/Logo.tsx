import { useCurrentLocale } from "@/locales/client";

export default function Logo() {
  const currentLocale = useCurrentLocale();

  const logoSrc =
    currentLocale === "en"
      ? "/assets/logo-white-01.svg"
      : "/assets/logo-white-01.svg";

  return (
    <img
      src={logoSrc}
      alt="Logo"
      className="h-18 w-auto"
    />
  );
}