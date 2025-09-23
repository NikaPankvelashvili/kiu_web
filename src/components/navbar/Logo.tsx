import { useCurrentLocale } from "@/locales/client";

export default function Logo() {
  const currentLocale = useCurrentLocale();

  const logoSrc =
    currentLocale === "en"
      ? "/assets/kiu-logo-eng.svg"
      : "/assets/kiu-logo-geo.png";

  return (
    <img
      src={logoSrc}
      alt="Logo"
      className="h-auto w-32 sm:w-32 md:w-36"
    />
  );
}