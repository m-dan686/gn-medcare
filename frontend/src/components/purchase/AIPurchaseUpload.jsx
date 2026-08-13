import React, { useState } from 'react';
import { UploadCloud, FileText, ScanLine, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const AIPurchaseUpload = ({ onUploadComplete }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [status, setStatus] = useState('idle'); // idle, uploading, processing, complete
    const [fileName, setFileName] = useState('');

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            startUploadProcess(files[0]);
        }
    };

    const handleFileInput = (e) => {
        if (e.target.files.length > 0) {
            startUploadProcess(e.target.files[0]);
        }
    };

    const startUploadProcess = async (file) => {
        setFileName(file.name);
        setStatus('uploading');

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('http://localhost:8081/api/v1/ai/extract', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error('Upload failed');

            setStatus('processing');
            const data = await response.json();
            
            setStatus('complete');
            setTimeout(() => {
                onUploadComplete(data);
            }, 800);
        } catch (error) {
            console.error('AI Extraction failed:', error);
            setStatus('idle');
            alert('Failed to process invoice. Please try again or use manual entry.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-8 animate-in fade-in zoom-in duration-300">

            {status === 'idle' && (
                <div
                    className={`w-full max-w-2xl h-80 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group
                    ${isDragging ? 'border-primary-500 bg-primary-50' : 'border-slate-300 hover:border-primary-400 hover:bg-slate-50'}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('file-upload').click()}
                >
                    <input id="file-upload" type="file" className="hidden" accept=".pdf,.png,.jpg,.jpeg" onChange={handleFileInput} />

                    <div className="bg-primary-50 p-6 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                        <UploadCloud className="w-12 h-12 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">Drag & Drop Purchase Bill</h3>
                    <p className="text-slate-500 text-sm mb-6 text-center max-w-sm">
                        Support for PDF, PNG, JPG. Our AI will automatically extract items, batches, and prices.
                    </p>
                    <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-sm transition-all hover:-translate-y-0.5">
                        Browse Files
                    </button>

                    <div className="mt-8 flex gap-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                        <span className="flex items-center gap-1"><ScanLine className="w-3 h-3" /> OCR Enabled</span>
                        <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> Auto-Entry</span>
                    </div>
                </div>
            )}

            {status !== 'idle' && (
                <div className="w-full max-w-lg bg-white rounded-3xl p-8 shadow-card border border-border text-center relative overflow-hidden">
                    {/* Status Icons */}
                    <div className="mb-6 flex justify-center">
                        {status === 'uploading' && <div className="p-4 bg-blue-50 text-blue-600 rounded-full animate-bounce"><UploadCloud className="w-10 h-10" /></div>}
                        {status === 'processing' && <div className="p-4 bg-primary-50 text-primary-600 rounded-full animate-pulse"><ScanLine className="w-10 h-10" /></div>}
                        {status === 'complete' && <div className="p-4 bg-green-50 text-green-600 rounded-full"><CheckCircle2 className="w-10 h-10" /></div>}
                    </div>

                    <h3 className="text-2xl font-bold text-slate-800 mb-2">
                        {status === 'uploading' && 'Uploading Invoice...'}
                        {status === 'processing' && 'AI Processing items...'}
                        {status === 'complete' && 'Extraction Complete!'}
                    </h3>

                    <p className="text-slate-500 text-sm mb-8">
                        {status === 'uploading' && `Transferring ${fileName} to secure server.`}
                        {status === 'processing' && 'Scanning for product names, batches, and expiry dates.'}
                        {status === 'complete' && 'Redirecting to preview...'}
                    </p>

                    {/* Progress Bar */}
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-1000 ease-out 
                            ${status === 'uploading' ? 'w-1/3 bg-blue-500' : ''}
                            ${status === 'processing' ? 'w-3/4 bg-primary-500' : ''}
                            ${status === 'complete' ? 'w-full bg-green-500' : ''}`}
                        ></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIPurchaseUpload;
