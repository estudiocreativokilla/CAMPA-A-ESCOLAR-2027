import React, { useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { PackItem } from '../types';
import { buildWhatsAppUrl, formatWhatsAppDisplay } from '../utils/storage';

interface WhatsAppQuoteModalProps {
  isOpen: boolean;
  pack: PackItem | null;
  whatsappNumber: string;
  brandName: string;
  onClose: () => void;
}

export const WhatsAppQuoteModal: React.FC<WhatsAppQuoteModalProps> = ({
  isOpen,
  pack,
  whatsappNumber,
  brandName,
  onClose,
}) => {
  const [packText, setPackText] = useState('');
  const [extras, setExtras] = useState('');
  const [studentName, setStudentName] = useState('');
  const [gradeSection, setGradeSection] = useState('');
  const [themeColors, setThemeColors] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [limaAddress, setLimaAddress] = useState('');
  const [shalomAgency, setShalomAgency] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setPackText(pack ? pack.title : '');
      setExtras('');
      setStudentName('');
      setGradeSection('');
      setThemeColors('');
      setDeliveryDate('');
      setLimaAddress('');
      setShalomAgency('');
    }
  }, [isOpen, pack]);

  if (!isOpen) return null;

  const message = [
    `Hola ${brandName}, quiero cotizar mi pedido escolar:`,
    `Pack: ${packText.trim() || ''}`,
    `Extras: ${extras.trim() || ''}`,
    `Nombre del estudiante: ${studentName.trim() || ''}`,
    `Grado y sección: ${gradeSection.trim() || ''}`,
    `Temática y colores: ${themeColors.trim() || ''}`,
    `Fecha de entrega: ${deliveryDate.trim() || ''}`,
    `Delivery (Lima) dirección: ${limaAddress.trim() || ''}`,
    `Envío a provincia agencia Shalom: ${shalomAgency.trim() || ''}`,
  ].join('\n');

  const waHref = buildWhatsAppUrl(whatsappNumber, message);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#23232A]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFDF7] rounded-3xl border border-[#23232A]/12 w-full max-w-lg max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-[#FFFDF7]/95 backdrop-blur-xs border-b border-[#23232A]/8 px-6 py-4 flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#E1F7F4] text-[#145850] flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </span>
            <div>
              <h2 id="quote-modal-title" className="font-display font-bold text-xl text-[#23232A]">
                Cotización rápida
              </h2>
              <p className="text-xs text-[#5C5B66] tabular-nums">
                WhatsApp: +51 {formatWhatsAppDisplay(whatsappNumber)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-[#23232A]/8 flex items-center justify-center cursor-pointer"
            aria-label="Cerrar cotización"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {pack?.imageDataUrl && (
            <div className="flex items-center gap-3.5 p-2.5 bg-white rounded-2xl border border-[#23232A]/10">
              <img
                src={pack.imageDataUrl}
                alt={pack.title}
                referrerPolicy="no-referrer"
                className="w-12 h-16 rounded-xl object-cover shrink-0 bg-[#F7F1FC]"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#D63B88]">Referencia de galería</p>
                <p className="font-display font-bold text-sm text-[#23232A] truncate">
                  {pack.title}
                </p>
              </div>
            </div>
          )}

          <div>
            <label htmlFor="wa-pack" className="block text-sm font-bold text-[#23232A] mb-1">
              Pack :
            </label>
            <input
              id="wa-pack"
              type="text"
              value={packText}
              onChange={(e) => setPackText(e.target.value)}
              placeholder="Ej. Pack escolar completo / Etiquetas 10"
              className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
            />
          </div>

          <div>
            <label htmlFor="wa-extras" className="block text-sm font-bold text-[#23232A] mb-1">
              Extras :
            </label>
            <input
              id="wa-extras"
              type="text"
              value={extras}
              onChange={(e) => setExtras(e.target.value)}
              placeholder="Ej. Llavero acrílico, etiquetas DTF, bolsita de tela"
              className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="wa-student" className="block text-sm font-bold text-[#23232A] mb-1">
                Nombre del estudiante :
              </label>
              <input
                id="wa-student"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Ej. Sofía Quispe"
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
              />
            </div>

            <div>
              <label htmlFor="wa-grade" className="block text-sm font-bold text-[#23232A] mb-1">
                Grado y sección :
              </label>
              <input
                id="wa-grade"
                type="text"
                value={gradeSection}
                onChange={(e) => setGradeSection(e.target.value)}
                placeholder="Ej. 2do grado 'A'"
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="wa-theme" className="block text-sm font-bold text-[#23232A] mb-1">
                Temática y colores :
              </label>
              <input
                id="wa-theme"
                type="text"
                value={themeColors}
                onChange={(e) => setThemeColors(e.target.value)}
                placeholder="Ej. Gatitos en rosa y lila pastel"
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
              />
            </div>

            <div>
              <label htmlFor="wa-date" className="block text-sm font-bold text-[#23232A] mb-1">
                Fecha de entrega :
              </label>
              <input
                id="wa-date"
                type="text"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                placeholder="Ej. 20 de febrero"
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="wa-lima" className="block text-sm font-bold text-[#23232A] mb-1">
              Delivery (Lima) dirección :
            </label>
            <input
              id="wa-lima"
              type="text"
              value={limaAddress}
              onChange={(e) => setLimaAddress(e.target.value)}
              placeholder="Distrito, avenida/calle y referencia"
              className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
            />
          </div>

          <div>
            <label htmlFor="wa-shalom" className="block text-sm font-bold text-[#23232A] mb-1">
              Envío a provincia agencia Shalom :
            </label>
            <input
              id="wa-shalom"
              type="text"
              value={shalomAgency}
              onChange={(e) => setShalomAgency(e.target.value)}
              placeholder="Ciudad y sede Shalom de destino"
              className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
            />
          </div>

          {/* Vista previa del mensaje */}
          <div className="bg-[#F7F1FC] rounded-2xl p-3.5 border border-[#D3B6F2]/70">
            <p className="text-xs font-bold text-[#4B2770] mb-1.5">Mensaje listo para enviar</p>
            <pre className="whitespace-pre-wrap font-body text-xs sm:text-[13px] text-[#23232A] leading-relaxed">
              {message}
            </pre>
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-bold text-base py-3.5 px-6 rounded-full transition-colors shadow-sm"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Enviar por WhatsApp</span>
            <ExternalLink className="w-4 h-4 opacity-90" />
          </a>
        </div>
      </div>
    </div>
  );
};
