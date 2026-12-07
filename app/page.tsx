import Scanner from "@/components/Scanner";
import HomeContent from "@/components/HomeContent";

const siteUrl = "https://secure-qr-scanner.vercel.app";
const publisher = {
  "@type": "Organization",
  name: "Marabunta Labs",
  url: "https://marabunta-labs.vercel.app",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Safe QR Scanner",
      url: `${siteUrl}/`,
      description:
        "Escáner de códigos QR que comprueba en VirusTotal si el enlace es phishing o malware.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      inLanguage: "es",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      publisher,
      author: publisher,
    },
    { "@type": "WebSite", name: "Safe QR Scanner", url: `${siteUrl}/` },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Scanner>
        <HomeContent />
      </Scanner>
    </>
  );
}
