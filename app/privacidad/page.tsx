import type { Metadata } from "next";
import Link from "next/link";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Política de privacidad y cookies",
  description:
    "Qué datos trata Safe QR Scanner: qué enlaces se envían a VirusTotal, qué se queda en tu navegador, cómo se usa la cámara y cómo gestionar la analítica.",
  alternates: { canonical: "/privacidad" },
};

const h2 = "text-xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-2";
const link = "text-blue-600 dark:text-blue-400 underline";

export default function Privacidad() {
  return (
    <main className="min-h-screen bg-slate-100 dark:bg-slate-950 p-4">
      <article className="max-w-3xl mx-auto mt-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 text-slate-600 dark:text-slate-300 leading-relaxed">
        <p className="mb-4 text-sm">
          <Link href="/" className={link}>
            ← Volver al escáner
          </Link>
        </p>
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mb-2">
          Política de privacidad y cookies: Safe QR Scanner
        </h1>
        <p className="text-sm">Última actualización: 30 de noviembre de 2026</p>

        <h2 className={h2}>1. Responsable</h2>
        <p>
          Safe QR Scanner es un proyecto de Marabunta Labs. Contacto: rodolerio@gmail.com.
        </p>

        <h2 className={h2}>2. Qué datos se tratan</h2>
        <p>
          <strong>Cámara e imágenes.</strong> Si activas la cámara, el navegador te pide permiso y el vídeo se
          procesa en tu dispositivo para leer el QR. Las imágenes que subes, arrastras o pegas se decodifican también
          en tu navegador. Ni el vídeo ni las imágenes se envían a nuestro servidor.
        </p>
        <p className="mt-3">
          <strong>Enlaces enviados a VirusTotal.</strong> Cuando el QR contiene una dirección http o https, tu
          navegador la envía a la ruta <code>/api/check-url</code> de esta web (alojada en Vercel) y esta consulta a
          VirusTotal si existe un análisis de esa dirección, usando una clave de API del servicio. VirusTotal recibe
          la dirección codificada en la consulta, pero esta consulta solo pide un informe ya existente. Solo se envía
          el enlace extraído, no la imagen. Los códigos que no contienen un enlace (WiFi, contactos, correos,
          teléfonos o texto) no se envían. Nuestro código no guarda las direcciones consultadas; solo registra un
          mensaje de error en el servidor si la consulta falla. Las direcciones pueden contener datos personales en
          sus parámetros, así que no escanees QR con enlaces privados si no quieres que se consulten.
        </p>
        <p className="mt-3">
          <strong>Historial local.</strong> Los últimos diez escaneos (texto o enlace, resultado, hora y una
          miniatura de 50 × 50 píxeles) se guardan en el almacenamiento local de tu navegador (
          <code>safe_qr_history</code>). No salen de tu dispositivo y puedes borrarlos con «Borrar todo». También se
          guarda tu preferencia de tema (<code>theme</code>) y tu elección sobre cookies (<code>ga-consent</code>).
        </p>
        <p className="mt-3">
          <strong>Analítica web (solo con tu consentimiento).</strong> Si pulsas «Aceptar», usamos Google Analytics 4
          para medir de forma agregada cómo se usa la web: páginas visitadas, duración de la visita, tipo de
          dispositivo y navegador, y ubicación aproximada (país y ciudad). Google Analytics 4 no registra ni almacena
          direcciones IP. Instala las cookies <code>_ga</code> y <code>_ga_&lt;ID&gt;</code> (hasta 2 años). No usamos
          estos datos para publicidad ni para elaborar perfiles personales.
        </p>
        <p className="mt-3">
          <strong>Analítica sin cookies.</strong> Esta web usa también Vercel Web Analytics, que mide visitas de forma
          agregada sin cookies ni identificadores personales.
        </p>

        <h2 className={h2}>3. Base legal</h2>
        <p>
          Tu consentimiento (art. 6.1.a RGPD y art. 22.2 LSSI) para la analítica con Google Analytics. Puedes
          retirarlo en cualquier momento con el botón «Gestionar cookies» o borrando las cookies del navegador.
          Rechazar no limita el uso de la web. La comprobación de enlaces en VirusTotal se realiza a petición tuya
          al escanear un código, para prestarte el servicio que usas (art. 6.1.b RGPD).
        </p>
        <p className="mt-3">
          <CookieSettingsButton className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Gestionar cookies
          </CookieSettingsButton>
        </p>

        <h2 className={h2}>4. Destinatarios y transferencias</h2>
        <p>
          Google Ireland Limited presta el servicio de Google Analytics y puede transferir datos a Google LLC
          (EE. UU.) bajo el Marco de Privacidad de Datos UE-EE. UU. Vercel Inc. aloja la web y la ruta de comprobación.
          VirusTotal, servicio de Google, recibe los enlaces que escaneas para consultar su reputación, y esa consulta
          puede implicar un tratamiento fuera del Espacio Económico Europeo; consulta su propia política de
          privacidad.
        </p>

        <h2 className={h2}>5. Conservación</h2>
        <p>
          Los datos de Google Analytics se conservan hasta 14 meses. El historial local permanece en tu navegador
          hasta que lo borres. Nuestro código no conserva las direcciones enviadas a VirusTotal; los registros de
          alojamiento de Vercel y las condiciones de conservación de VirusTotal se rigen por sus políticas.
        </p>

        <h2 className={h2}>6. Tus derechos</h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad
          escribiendo a rodolerio@gmail.com. Si consideras que tus datos no se han tratado correctamente, puedes
          reclamar ante la Agencia Española de Protección de Datos (
          <a href="https://www.aepd.es" className={link} rel="noopener noreferrer">
            www.aepd.es
          </a>
          ).
        </p>

        <h2 className={h2}>7. Cambios</h2>
        <p>Si esta política cambia, se actualizará en esta página con una nueva fecha.</p>

        <p className="mt-10 text-sm text-center">
          <a href="https://marabunta-labs.vercel.app" className={link}>
            Hecho por Marabunta Labs
          </a>
        </p>
      </article>
    </main>
  );
}
