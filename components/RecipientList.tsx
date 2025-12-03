
import React from 'react';

interface RecipientListProps {
  recipients: string[];
}

export const RecipientList: React.FC<RecipientListProps> = ({ recipients }) => {
  if (recipients.length === 0) {
    return null;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-bold mb-3 text-slate-800">
        Recipients ({recipients.length})
      </h3>
      <div className="bg-slate-50 rounded-md p-3 max-h-48 overflow-y-auto">
        <ul className="text-sm text-slate-600 space-y-1">
          {recipients.slice(0, 100).map((email, index) => (
            <li key={index} className="truncate">{email}</li>
          ))}
          {recipients.length > 100 && (
            <li className="font-semibold text-slate-500 mt-2">...and {recipients.length - 100} more</li>
          )}
        </ul>
      </div>
    </div>
  );
};
