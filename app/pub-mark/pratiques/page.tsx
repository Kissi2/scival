export default function PubMarkPratiques() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <p className="text-green-600 text-xs font-bold uppercase tracking-widest mb-2">Pub &amp; Marketing</p>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">Pratiques professionnelles</h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Rapports de stage et travaux pratiques des étudiants de la filière Pub &amp; Marketing — Licence 3 &amp; Master 2.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center py-24 text-center bg-white border border-gray-200">
        <div className="w-14 h-14 bg-green-50 flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-gray-800 font-bold text-lg mb-2">Bientôt disponible</h3>
        <p className="text-gray-400 text-sm max-w-sm">
          Les pratiques professionnelles de la filière Pub &amp; Marketing seront accessibles très prochainement.
        </p>
      </div>
    </div>
  );
}
