import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { EmailEditor } from './components/EmailEditor';
import { RecipientList } from './components/RecipientList';
import { sendBulkEmails } from './services/emailService';

const App: React.FC = () => {
  const [recipients, setRecipients] = useState<string[]>([]);
  const [subject, setSubject] = useState<string>('');
  const [body, setBody] = useState<string>('');
  
  const [isSending, setIsSending] = useState<boolean>(false);
  
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleFileParsed = useCallback((emails: string[]) => {
    setRecipients(emails);
    setError(null);
    setSuccessMessage(null);
  }, []);

  const handleSendEmails = useCallback(async () => {
    if (recipients.length === 0) {
      setError('Please upload a file with recipient emails.');
      return;
    }
    if (!subject) {
      setError('Please enter an email subject.');
      return;
    }
    if (!body) {
      setError('Please enter an email body.');
      return;
    }

    setIsSending(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await sendBulkEmails(recipients, subject, body);
      setSuccessMessage(response.message);
      setRecipients([]);
      setSubject('');
      setBody('');
    } catch (err) {
      const errorMessage = (err instanceof Error) ? err.message : 'An unknown error occurred.';
      setError(`Failed to send emails: ${errorMessage}`);
    } finally {
      setIsSending(false);
    }
  }, [recipients, subject, body]);

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Bulk Email Sender</h1>
          <p className="text-lg text-slate-600 mt-2">Upload your list, write your message, and send.</p>
        </header>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md shadow-sm" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}
        {successMessage && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-md shadow-sm" role="alert">
            <p className="font-bold">Success</p>
            <p>{successMessage}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-8">
            <FileUpload onFileParsed={handleFileParsed} isSending={isSending} />
            <RecipientList recipients={recipients} />
          </div>

          <div className="md:col-span-2">
            <EmailEditor 
              subject={subject}
              setSubject={setSubject}
              body={body}
              setBody={setBody}
              isSending={isSending}
            />
          </div>
        </div>

        <footer className="mt-8 text-center sticky bottom-0 bg-slate-100/80 backdrop-blur-sm py-4">
          <button 
            onClick={handleSendEmails}
            disabled={isSending || recipients.length === 0 || !subject || !body}
            className="w-full max-w-md mx-auto bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center text-lg"
          >
            {isSending ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending to {recipients.length} recipients...
              </>
            ) : (
              `Send to ${recipients.length} recipients`
            )}
          </button>
        </footer>
      </main>
    </div>
  );
};

export default App;