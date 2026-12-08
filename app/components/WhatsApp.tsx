const WHATSAPP_NUMBER = "919326479137";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-thunder text-carbon shadow-none transition-colors duration-200 hover:bg-carbon hover:text-thunder"
    >
      <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7" aria-hidden="true">
        <path d="M16.004 4C9.376 4 4 9.373 4 16c0 2.42.714 4.675 1.943 6.567L4.6 28l5.59-1.46A11.93 11.93 0 0 0 16.004 28C22.63 28 28 22.627 28 16S22.63 4 16.004 4Zm6.996 16.95c-.293.826-1.455 1.567-2.001 1.645-.511.073-1.157.104-1.866-.117-.43-.133-.983-.31-1.692-.608-2.977-1.285-4.918-4.28-5.066-4.48-.148-.199-1.207-1.606-1.207-3.06s.753-2.17 1.02-2.468c.267-.298.582-.372.776-.372.193 0 .388.002.557.01.178.009.418-.068.653.498.242.582.823 2.014.896 2.161.074.149.123.323.025.52-.099.198-.148.323-.296.498-.148.173-.312.388-.445.52-.148.148-.302.31-.13.605.173.297.769 1.267 1.65 2.052 1.133 1.01 2.09 1.323 2.387 1.47.297.149.47.124.643-.074.173-.198.74-.863.939-1.16.198-.298.396-.248.668-.149.272.099 1.726.814 2.023.962.297.149.495.223.569.347.074.124.074.72-.218 1.546Z" />
      </svg>
    </a>
  );
}
