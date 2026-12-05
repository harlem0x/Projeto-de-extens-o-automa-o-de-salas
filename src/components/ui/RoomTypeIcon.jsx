import React from 'react';
import { Package, Users, DoorClosed } from 'lucide-react';

export const RoomTypeIcon = ({ type, className = 'w-6 h-6 text-[#086B43]' }) => {
  switch (type) {
    case 'lab':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#E9F5EC] border border-[#086B43]/20 flex items-center justify-center shrink-0">
          <span className="text-[11px] font-extrabold text-[#086B43] tracking-tighter border-2 border-[#086B43] rounded px-1 leading-tight">
            01
          </span>
        </div>
      );
    case 'storage':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#E9F5EC] border border-[#086B43]/20 flex items-center justify-center shrink-0">
          <Package className={className} />
        </div>
      );
    case 'meeting':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#E9F5EC] border border-[#086B43]/20 flex items-center justify-center shrink-0">
          <Users className={className} />
        </div>
      );
    default:
      return (
        <div className="w-9 h-9 rounded-lg bg-[#E9F5EC] border border-[#086B43]/20 flex items-center justify-center shrink-0">
          <DoorClosed className={className} />
        </div>
      );
  }
};

export default RoomTypeIcon;
