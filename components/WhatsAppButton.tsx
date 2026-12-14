export function WhatsAppButton() {
  return (
    <a
      href={
        "https://api.whatsapp.com/send?phone=919741088523&text=Hello%20SHOBHA%20Finadvisors%20team%2C%20I%20would%20like%20to%20schedule%20a%20consultation."
      }
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center justify-center w-13 h-13 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white ring-2 ring-[#D6B265] shadow-xl shadow-[#072118]/35 hover:scale-105 transition-all "
    >
      <span className="hidden sm:block pointer-events-none absolute right-16 whitespace-nowrap px-3 py-1.5 rounded-lg bg-[#0E3B2C] text-[#FAF6EE] border border-[#D6B265]/60 text-[11px] font-bold tracking-wider uppercase shadow-lg opacity-0 group-hover:opacity-100 transition-all">
        Chat on WhatsApp
      </span>
      <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#D6B265] border-2 border-[#0E3B2C]" />
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-current text-white"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.616 4.648 1.787 6.672L2.557 29.59l7.08-1.856a13.28 13.28 0 0 0 6.367 1.622h.005c7.362 0 13.324-5.972 13.324-13.337 0-3.562-1.387-6.911-3.904-9.431a13.255 13.255 0 0 0-9.425-3.921zm0 24.442h-.004a11.08 11.08 0 0 1-5.647-1.545l-.405-.24-4.201 1.102 1.121-4.095-.264-.42a11.045 11.045 0 0 1-1.693-5.907c0-6.112 4.974-11.087 11.094-11.087 2.962 0 5.747 1.155 7.84 3.25a11.015 11.015 0 0 1 3.243 7.847c0 6.114-4.974 11.095-11.084 11.095zm6.08-8.308c-.333-.167-1.971-.973-2.277-1.084-.305-.111-.528-.167-.75.167-.222.334-.861 1.084-1.056 1.306-.194.223-.389.25-.722.084-.333-.167-1.407-.519-2.681-1.655-.991-.884-1.66-1.976-1.855-2.31-.194-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.195.222-.334.333-.556.111-.223.056-.417-.028-.584-.083-.167-.75-1.807-1.028-2.474-.271-.65-.546-.562-.75-.572-.194-.01-.417-.012-.639-.012-.222 0-.583.083-.889.417-.306.334-1.167 1.14-1.167 2.78 0 1.64 1.195 3.224 1.361 3.447.167.222 2.351 3.591 5.697 5.035.796.344 1.417.549 1.901.703.799.254 1.526.218 2.101.132.641-.096 1.971-.806 2.249-1.584.278-.778.278-1.445.194-1.584-.083-.139-.305-.222-.638-.389z" />
      </svg>
    </a>
  );
}
