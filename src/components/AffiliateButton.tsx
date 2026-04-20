type Props = {
  href: string;
  label?: string;
  provider?: "rakuten" | "jalan" | "other";
};

export default function AffiliateButton({ href, label = "予約はこちら", provider = "rakuten" }: Props) {
  const colors: Record<string, string> = {
    rakuten: "bg-red-500 hover:bg-red-600",
    jalan: "bg-orange-500 hover:bg-orange-600",
    other: "bg-blue-500 hover:bg-blue-600",
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`inline-block mt-4 px-6 py-3 rounded-full text-white font-bold text-sm transition ${colors[provider]}`}
    >
      {label} →
    </a>
  );
}
