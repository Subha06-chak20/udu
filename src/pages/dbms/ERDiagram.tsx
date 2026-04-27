import { Database, Key, ArrowRightLeft } from 'lucide-react';
import { motion } from 'motion/react';

const entities = [
  {
    name: 'Visitor',
    color: 'border-l-neon-pink',
    attributes: [
      { name: 'visitor_id', pk: true },
      { name: 'name' },
      { name: 'email' },
      { name: 'phone' },
    ]
  },
  {
    name: 'Booking',
    color: 'border-l-neon-blue',
    attributes: [
      { name: 'booking_id', pk: true },
      { name: 'visitor_id', fk: true },
      { name: 'visit_date' },
      { name: 'total_amount' },
      { name: 'payment_status' }
    ]
  },
  {
    name: 'Ride',
    color: 'border-l-neon-green',
    attributes: [
      { name: 'ride_id', pk: true },
      { name: 'name' },
      { name: 'type' },
      { name: 'capacity' },
      { name: 'status' }
    ]
  },
  {
    name: 'Booking_Ride',
    color: 'border-l-neon-purple',
    attributes: [
      { name: 'booking_id', pk: true, fk: true },
      { name: 'ride_id', pk: true, fk: true },
      { name: 'slot_id', pk: true, fk: true },
      { name: 'quantity' }
    ],
    isAssociative: true
  },
  {
    name: 'TimeSlot',
    color: 'border-l-orange-400',
    attributes: [
      { name: 'slot_id', pk: true },
      { name: 'start_time' },
      { name: 'end_time' },
    ]
  }
];

export default function ERDiagram() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-2 mb-4 border-b border-gray-800">
        <div>
          <h1 className="text-xl font-bold uppercase tracking-wider text-neon-blue flex items-center gap-2">
            Schema Documentation
          </h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
            Core entities, attributes, and their relationships.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 relative p-2">
        {entities.map((entity, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={entity.name}
            className={`col-span-12 md:col-span-6 lg:col-span-4 glass neon-border rounded-xl p-4 border-l-4 ${entity.color}`}
          >
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-200">
                {entity.name} 
                <span className="text-[8px] font-normal text-gray-500 block">{entity.isAssociative ? '(Associative)' : '(Strong Entity)'}</span>
              </h3>
              {entity.isAssociative && <ArrowRightLeft size={14} className="text-gray-500" />}
            </div>
            <ul className="space-y-1.5 font-mono text-[10px]">
              {entity.attributes.map(attr => (
                <li key={attr.name} className="flex grid-cols-2 items-center gap-2 py-1 border-b border-gray-800/50 last:border-0 hover:bg-white/5 px-1 rounded">
                   <div className="flex gap-1 shrink-0 w-8">
                    {attr.pk && <span className="text-neon-pink font-bold">PK:</span>}
                    {attr.fk && !attr.pk && <span className="text-neon-blue font-bold">FK:</span>}
                    {attr.fk && attr.pk && <span className="text-neon-blue font-bold">FK:</span>}
                  </div>
                  <span className={`${attr.pk ? 'text-neon-pink' : 'text-gray-400'}`}>
                    {attr.name} <span className="text-gray-600 opacity-50 ml-1">({attr.pk ? 'INT' : 'VARCHAR'})</span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
        {/* Simple relationship notes since drawing lines in CSS grid is complex without heavy math/svg */}
        <div className="col-span-12 mt-2 glass neon-border p-4 rounded-xl text-[10px] text-gray-400 uppercase tracking-widest border-l-4 border-l-gray-600">
          <h3 className="font-bold text-gray-300 mb-2 border-b border-gray-800 pb-1">Foreign Key Constraints Map:</h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            <li className="bg-black/40 p-2 rounded"><strong>Visitor (1) ↔ (N) Booking:</strong> HasMany constraint</li>
            <li className="bg-black/40 p-2 rounded"><strong>Booking (M) ↔ (N) Ride:</strong> Resolved via Booking_Ride</li>
            <li className="bg-black/40 p-2 rounded"><strong>Booking_Ride (N) ↔ (1) TimeSlot:</strong> Slot normalization</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

