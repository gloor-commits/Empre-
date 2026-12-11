import React from 'react';
import { FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#14221C] text-[#FAF9F6] py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold">Cosecha Justa</p>
            <p className="mt-2 text-sm text-[#C6D1CB] leading-relaxed max-w-md">
              Comercialización directa de canastas agroecológicas de pequeños agricultores de
              Cotopaxi hacia hogares de Quito. Constituida como Sociedad por Acciones Simplificada
              (SAS) con convenios bajo la Economía Popular y Solidaria.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-[#9ED6B7]">Equipo proponente y respaldo</h3>
            <p className="mt-2 text-sm text-[#FAF9F6]">
              Eliannys Carrillo · Alisson Robles · Geovanna Loor
            </p>
            <p className="mt-1 text-xs text-[#C6D1CB]">
              Universidad Ecotec · Desarrollo y Evaluación de Proyectos II (ADM347) · Diciembre
              2026
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#9ED6B7]">Documentación de respaldo</h3>
            <div className="mt-2.5 flex flex-col gap-2 text-sm">
              <a
                href="./assets/aistudio/Cosecha_Justa__Presentacio_n_Ejecutiva_de_Impacto_5cfe8dd0.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C6D1CB] hover:text-white transition-colors"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Presentación Ejecutiva (PDF)</span>
              </a>
              <a
                href="./assets/aistudio/Informe_Final_Cosecha_Justa_1_bbf363b7.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C6D1CB] hover:text-white transition-colors"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Informe Final ADM347 (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9BAFA4]">
          <p>
            Inversión inicial evaluada: USD 106,365 · Fuentes macro: INEC (ENEMDU dic. 2025 / jun.
            2026), BCE y SRI (IVA 0% LRTI art. 55).
          </p>
          <p>Prototipo funcional MVP · Cosecha Justa</p>
        </div>
      </div>
    </footer>
  );
};
