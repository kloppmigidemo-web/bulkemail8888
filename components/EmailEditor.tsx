import React from 'react';

interface EmailEditorProps {
  subject: string;
  setSubject: (value: string) => void;
  body: string;
  setBody: (value: string) => void;
  isSending: boolean;
}

export const EmailEditor: React.FC<EmailEditorProps> = ({
  subject,
  setSubject,
  body,
  setBody,
  isSending
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-4 text-slate-800">2. Compose Email</h2>
        <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
        <input 
          type="text"
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Your awesome email subject"
          disabled={isSending}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 transition disabled:bg-slate-50 disabled:cursor-not-allowed"
        />
      </div>
      
      <div>
        <label htmlFor="body" className="block text-sm font-medium text-slate-700 mb-1">Email Body</label>
        <textarea 
          id="body"
          rows={15}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Your email content will appear here... Supports HTML."
          disabled={isSending}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 transition disabled:bg-slate-50 disabled:cursor-not-allowed font-mono text-sm"
        />
      </div>
    </div>
  );
};