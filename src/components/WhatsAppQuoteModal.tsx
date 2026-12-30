import React, { useState } from 'react';
import { ExternalLink, MessageCircle, Minus, Plus, X } from 'lucide-react';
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
  const [quantity, setQuantity] = useState(1);
  const [studentName, setStudentName] = useState('');
  const [grade, setGrade] = useState('');
  const [deliveryType, setDeliveryType] = useState<'lima' | 'provincia'>('lima');
  const [notes, setNotes] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setStudentName('');
      setGrade(pack?.gradeLabel && pack.gradeLabel !== 'Todos los niveles' ? pack.gradeLabel : '');
      setNotes('');
      setDeliveryType('lima');
    }
  }, [isOpen, pack]);

  if (!isOpen) return null;

  const selectedLabel = pack ? pack.title : 'Pack Escolar Personalizado 2027';
  const deliveryLabel =
    deliveryType === 'lima' ? 'Delivery en Lima' : 'Envío a provincia';

  const messageLines = [
    `Hola ${brandName}, quiero cotizar mi pedido escolar:`,
    `• Pack: ${selectedLabel}`,
    `• Cantidad: ${quantity} ${quantity === 1 ? 'pack' : 'packs'}`,
    studentName.trim() ? `• Nombre de referencia: ${studentName.trim()}` : null,
    grade.trim() ? `• Grado / nivel: ${grade.trim()}` : null,
    `• Entrega: ${deliveryLabel}`,
    notes.trim() ? `• Detalles / temática: ${notes.trim()}` : null,
  ].filter(Boolean);

  const message = messageLines.join('\n');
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
        <div className="sticky top-0 bg-[#FFFDF7]/95 backdrop-blur-xs border-b border-[#23232A]/8 px-6 py-4 flex items-center justify-between gap-4">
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

        <div className="p-6 space-y-5">
          {/* Resumen del pack seleccionado */}
          <div className="flex items-center gap-3.5 p-3 bg-white rounded-2xl border border-[#23232A]/10">
            {pack?.imageDataUrl && (
              <img
                src={pack.imageDataUrl}
                alt={pack.title}
                referrerPolicy="no-referrer"
                className="w-16 h-12 rounded-xl object-cover shrink-0 bg-[#F7F1FC]"
              />
            )}
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#D63B88]">Modelo elegido</p>
              <p className="font-display font-bold text-[#23232A] truncate">{selectedLabel}</p>
              {pack?.priceRef && (
                <p className="text-xs font-semibold text-[#5C5B66] tabular-nums">
                  Referencia: {pack.priceRef}
                </p>
              )}
            </div>
          </div>

          {/* Cantidad */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-bold text-[#23232A]">Cantidad de packs</span>
            <div className="inline-flex items-center gap-3 bg-white border border-[#23232A]/15 rounded-full p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full hover:bg-[#FFE4F1] flex items-center justify-center cursor-pointer"
                aria-label="Disminuir cantidad"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-display font-bold text-[#23232A] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(30, q + 1))}
                className="w-8 h-8 rounded-full hover:bg-[#FFE4F1] flex items-center justify-center cursor-pointer"
                aria-label="Aumentar cantidad"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Nombre y grado */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="wa-student"
                className="block text-sm font-bold text-[#23232A] mb-1.5"
              >
                Nombre de referencia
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
              <label htmlFor="wa-grade" className="block text-sm font-bold text-[#23232A] mb-1.5">
                Grado / nivel
              </label>
              <input
                id="wa-grade"
                type="text"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="Ej. 3° de Primaria"
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
              />
            </div>
          </div>

          {/* Modalidad de entrega */}
          <div>
            <span className="block text-sm font-bold text-[#23232A] mb-2">Entrega</span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeliveryType('lima')}
                className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                  deliveryType === 'lima'
                    ? 'bg-[#E1F7F4] border-[#54ACA2] text-[#145850]'
                    : 'bg-white border-[#23232A]/12 text-[#5C5B66] hover:text-[#23232A]'
                }`}
              >
                Delivery en Lima
              </button>
              <button
                type="button"
                onClick={() => setDeliveryType('provincia')}
                className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                  deliveryType === 'provincia'
                    ? 'bg-[#F2EAFC] border-[#B996E0] text-[#4B2770]'
                    : 'bg-white border-[#23232A]/12 text-[#5C5B66] hover:text-[#23232A]'
                }`}
              >
                Envío a provincia
              </button>
            </div>
          </div>

          {/* Notas adicionales */}
          <div>
            <label htmlFor="wa-notes" className="block text-sm font-bold text-[#23232A] mb-1.5">
              Temática, colores o dudas (opcional)
            </label>
            <textarea
              id="wa-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej. Me gustaría en colores pastel lila y menta con temática de gatitos."
              className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2] resize-none"
            />
          </div>

          {/* Vista previa del mensaje */}
          <div className="bg-[#F7F1FC] rounded-2xl p-3.5 border border-[#D3B6F2]/70">
            <p className="text-xs font-bold text-[#4B2770] mb-1.5">Mensaje listo para enviar</p>
            <pre className="whitespace-pre-wrap font-body text-xs sm:text-[13px] text-[#23232A] leading-relaxed">
              {message}
            </pre>
          </div>

          {/* CTA de WhatsApp mediante enlace seguro (evita bloqueo de window.open en iframes) */}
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
