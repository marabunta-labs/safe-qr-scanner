const h2 = "text-xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-3";
const h3 = "font-semibold text-slate-800 dark:text-slate-100 mt-5 mb-1";

export default function HomeContent() {
  return (
    <section
      id="info"
      className="w-full max-w-3xl mt-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 text-slate-600 dark:text-slate-300 leading-relaxed text-left"
    >
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3">
        Qué es el quishing y por qué conviene comprobar un QR
      </h2>
      <p>
        El <em>quishing</em> es el phishing que usa códigos QR. Un QR no deja ver a dónde lleva hasta que lo
        escaneas, así que alguien puede pegar una pegatina falsa sobre un cartel, una factura o un parquímetro y
        redirigirte a una página que imita a un banco, a un servicio de pago o a un inicio de sesión. Safe QR
        Scanner lee el código y consulta la reputación del enlace antes de que decidas abrirlo.
      </p>

      <h2 className={h2}>Cómo comprueba Safe QR Scanner un enlace</h2>
      <ol className="list-decimal pl-5 space-y-1">
        <li>
          Eliges cómo escanear: cámara del dispositivo, subir o arrastrar una imagen, o pegarla con Ctrl + V. La
          imagen se decodifica en tu navegador y no se sube a ningún servidor.
        </li>
        <li>
          Si el contenido del QR contiene una dirección http o https, esa dirección se envía a nuestro servidor, que
          pregunta a VirusTotal si ya existe un análisis de ese enlace.
        </li>
        <li>
          Si algún motor de seguridad de VirusTotal lo marca como malicioso o phishing, verás un aviso de peligro con
          el número de motores. Si ninguno lo marca, se muestra como seguro. Si VirusTotal no tiene datos, se
          muestra como desconocido.
        </li>
        <li>
          Decides tú si abrir el enlace. Cuando el resultado es de peligro, el botón cambia a «Abrir enlace de todos
          modos».
        </li>
      </ol>
      <p className="mt-3">
        Otros contenidos, como redes WiFi, contactos vCard, correos, teléfonos o texto plano, se muestran en tu
        dispositivo sin enviarse a VirusTotal.
      </p>

      <h2 className={h2}>Límites de la herramienta</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          «Seguro» significa que VirusTotal no tiene detecciones para ese enlace, no que esté garantizado. Una web
          maliciosa muy reciente puede no estar todavía en su base de datos.
        </li>
        <li>
          La consulta busca un informe existente: no analiza la página en directo ni la abre. Un enlace nuevo sale
          como desconocido.
        </li>
        <li>
          No expande acortadores ni sigue redirecciones; se comprueba la dirección tal como aparece en el QR.
        </li>
        <li>
          Solo se comprueban direcciones http y https. Si el servicio de VirusTotal no responde, no se muestra
          resultado de análisis.
        </li>
        <li>
          Un QR legítimo puede apuntar a una web comprometida, y un aviso no sustituye al sentido común.
        </li>
      </ul>

      <h2 className={h2}>Preguntas frecuentes</h2>
      <h3 className={h3}>¿Se guardan mis imágenes o mi cámara?</h3>
      <p>
        No. La cámara y las imágenes se procesan en tu navegador. Solo la dirección web extraída del QR viaja a
        nuestro servidor para consultarla en VirusTotal. Los detalles están en la{" "}
        <a href="/privacidad" className="text-blue-600 dark:text-blue-400 underline">
          política de privacidad
        </a>
        .
      </p>
      <h3 className={h3}>¿Cómo sé si un QR es sospechoso antes de escanearlo?</h3>
      <p>
        Desconfía de pegatinas superpuestas sobre otro código, de QR en correos o cartas inesperadas y de los que
        piden datos de pago o contraseñas. Después de escanear, lee la dirección completa y comprueba que el
        dominio es el que esperas.
      </p>
      <h3 className={h3}>¿Qué significa «enlace desconocido»?</h3>
      <p>
        VirusTotal no tiene un análisis de esa dirección. No quiere decir que sea segura ni peligrosa: procede con
        precaución y evita introducir datos personales.
      </p>
      <h3 className={h3}>¿Funciona en el móvil?</h3>
      <p>
        Sí. Puedes usar la cámara trasera del móvil, con linterna si tu navegador la admite, o cargar una captura
        de pantalla con el QR. La interfaz está disponible en español e inglés.
      </p>
      <h3 className={h3}>¿Tiene coste o necesita registro?</h3>
      <p>No. Se usa sin cuenta y sin pagar.</p>
      <h3 className={h3}>¿Guarda un historial?</h3>
      <p>
        Los últimos diez escaneos se guardan solo en el almacenamiento local de tu navegador, con una miniatura
        diminuta. Puedes borrarlos con «Borrar todo» en el panel de escaneos recientes.
      </p>
    </section>
  );
}
