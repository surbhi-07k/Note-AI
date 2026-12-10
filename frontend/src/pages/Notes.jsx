
import {
    useEffect,
    useRef,
    useState
} from "react";

import { useNavigate } from "react-router-dom";

import useAuth from "../context/useAuth";

import {
    getNotes,
    getNote,
    deleteNote
} from "../services/noteService";

import {
    uploadDocument
} from "../services/documentService";

import generateNotesPdf from "../utils/generateNotesPdf";


const Notes = () => {

    const { token } = useAuth();

    const navigate = useNavigate();

    const fileInputRef = useRef(null);

    const [notes, setNotes] = useState([]);

    const [loading, setLoading] = useState(true);

    const [uploading, setUploading] = useState(false);

    const [downloadingNoteId, setDownloadingNoteId] = useState(null);

    const [error, setError] = useState("");


    // ==========================================
    // Load AI Notes
    // ==========================================

    
useEffect(() => {

    if (!token) {
        return;
    }

    const loadNotes = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await getNotes(token);

            setNotes(response.data?.notes || []);

        } catch (error) {

            console.error("Load notes error:", error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to load AI notes."
            );

        } finally {

            setLoading(false);

        }
    };

    loadNotes();

}, [token]);



    // ==========================================
    // Open PDF picker
    // ==========================================

    const handleUploadClick = () => {

        fileInputRef.current?.click();

    };


    // ==========================================
    // Upload selected PDF
    // ==========================================

    const handleFileChange = async (event) => {

        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        setError("");

        if (
            file.type !== "application/pdf" &&
            !file.name.toLowerCase().endsWith(".pdf")
        ) {

            setError("Please select a PDF file.");

            event.target.value = "";

            return;
        }

        if (file.size > 10 * 1024 * 1024) {

            setError("PDF size must be less than 10 MB.");

            event.target.value = "";

            return;
        }

        try {

            setUploading(true);

            await uploadDocument(file, token);

            event.target.value = "";

            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to upload PDF."
            );

        } finally {

            setUploading(false);

        }
    };


    // ==========================================
    // Download AI Notes as PDF
    // ==========================================

    const handleDownload = async (noteId, noteTitle) => {

        let pdfUrl = null;

        try {

            setError("");

            setDownloadingNoteId(noteId);

            // Fetch complete note details
            const response = await getNote(noteId, token);

            const fullNote = response.data?.note;

            if (!fullNote) {
                throw new Error("Unable to retrieve complete notes.");
            }

            // Generate PDF using existing utility
            const pdfResult = generateNotesPdf(fullNote);

            // Verify that PDF utility returns a Blob
            if (!(pdfResult instanceof Blob)) {
                throw new Error(
                    "PDF generation failed. Please check generateNotesPdf.js."
                );
            }

            // Create temporary PDF URL
            pdfUrl = URL.createObjectURL(pdfResult);

            // Prepare safe filename
            // Prepare PDF filename
            const safeTitle = (noteTitle || "NoteAI-Notes")
                .replaceAll("/", "_")
                .replaceAll("\\", "_")
                .replaceAll(":", "_")
                .replaceAll("*", "_")
                .replaceAll("?", "_")
                .replaceAll('"', "_")
                .replaceAll("<", "_")
                .replaceAll(">", "_")
                .replaceAll("|", "_")
                .trim();

            // Create download link
            const link = document.createElement("a");

            link.href = pdfUrl;

            link.download = `${safeTitle || "NoteAI-Notes"}.pdf`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

        } catch (error) {

            console.error("PDF download error:", error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to download PDF."
            );

        } finally {

            if (pdfUrl) {

                setTimeout(() => {
                    URL.revokeObjectURL(pdfUrl);
                }, 60000);

            }

            setDownloadingNoteId(null);

        }
    };


    // ==========================================
    // Delete AI Note
    // ==========================================

    const handleDelete = async (noteId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this AI note?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setError("");

            await deleteNote(noteId, token);

            setNotes((previousNotes) =>
                previousNotes.filter(
                    (note) => note._id !== noteId
                )
            );

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to delete note."
            );
        }
    };


    // ==========================================
    // Loading
    // ==========================================

    if (loading) {

        return (

            <main className="notes-page">

                <div className="notes-container">

                    <div className="notes-loading">
                        Loading your AI notes...
                    </div>

                </div>

            </main>

        );
    }


    // ==========================================
    // Main UI
    // ==========================================

    return (

        <main className="notes-page">

            <style>{`

                .download-note-button {
                    background: linear-gradient(
                        135deg,
                        #0798b9,
                        #13b5c4
                    );

                    color: #ffffff;

                    border: none;

                    border-radius: 10px;

                    padding: 11px 14px;

                    font-size: 13px;

                    font-weight: 600;

                    cursor: pointer;

                    transition: all 0.3s ease;
                }

                .download-note-button:hover {
                    transform: translateY(-2px);

                    box-shadow: 0 5px 14px
                        rgba(7, 152, 185, 0.25);
                }

                .download-note-button:disabled {
                    opacity: 0.6;

                    cursor: not-allowed;

                    transform: none;
                }

                .note-actions {
                    display: flex;

                    flex-wrap: wrap;

                    gap: 10px;
                }

            `}</style>


            <div className="notes-container">

                {/* Hidden PDF input */}

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                />


                {/* Header */}

                <div className="notes-hero">

                    <div>

                        <div className="notes-badge">
                            ✨ AI Powered
                        </div>

                        <h1>
                            My AI Notes
                        </h1>

                        <p>
                            Smart study notes generated
                            from your PDF documents.
                        </p>

                    </div>

                    <button
                        type="button"
                        className="upload-pdf-button"
                        onClick={handleUploadClick}
                        disabled={uploading}
                    >
                        {uploading
                            ? "Uploading..."
                            : "+ Upload PDF"}
                    </button>

                </div>


                {/* Error */}

                {error && (

                    <div className="notes-error">
                        {error}
                    </div>

                )}


                {/* Notes */}

                {notes.length === 0 ? (

                    <div className="notes-empty">

                        <div className="empty-icon">
                            📚
                        </div>

                        <h2>
                            No AI notes yet
                        </h2>

                        <p>
                            Upload a PDF to create
                            your first set of smart
                            study notes.
                        </p>

                        <button
                            type="button"
                            className="primary-button"
                            onClick={handleUploadClick}
                            disabled={uploading}
                        >
                            {uploading
                                ? "Uploading..."
                                : "Upload Your First PDF"}
                        </button>

                    </div>

                ) : (

                    <>

                        <div className="notes-count">

                            {notes.length} AI{" "}

                            {notes.length === 1
                                ? "Note"
                                : "Notes"}

                        </div>


                        <div className="notes-grid">

                            {notes.map((note) => (

                                <article
                                    className="note-card"
                                    key={note._id}
                                >

                                    <div className="note-card-top">

                                        <div className="note-icon">
                                            🤖
                                        </div>

                                        <span>
                                            AI Generated
                                        </span>

                                    </div>


                                    <h2>
                                        {note.title || "Untitled Notes"}
                                    </h2>


                                    <p className="note-source">

                                        📄{" "}

                                        {note.document
                                            ?.originalFileName ||
                                            "PDF Document"}

                                    </p>


                                    <p className="note-summary">

                                        {note.summary
                                            ? note.summary.slice(0, 180)
                                            : "AI-generated study notes."}

                                        {note.summary &&
                                            note.summary.length > 180
                                            ? "..."
                                            : ""}

                                    </p>


                                    <div className="note-card-bottom">

                                        <span>
                                            {note.keyPoints?.length || 0}{" "}
                                            Key Points
                                        </span>

                                    </div>


                                    {/* Note Actions */}

                                    <div className="note-actions">

                                        <button
                                            type="button"
                                            className="view-note-button"
                                            onClick={() =>
                                                navigate(
                                                    `/notes/${note._id}`
                                                )
                                            }
                                        >
                                            View Notes
                                        </button>


                                        <button
                                            type="button"
                                            className="download-note-button"
                                            onClick={() =>
                                                handleDownload(
                                                    note._id,
                                                    note.title
                                                )
                                            }
                                            disabled={
                                                downloadingNoteId !== null
                                            }
                                        >
                                            {downloadingNoteId === note._id
                                                ? "Downloading..."
                                                : "⬇ Download Notes"}
                                        </button>


                                        <button
                                            type="button"
                                            className="delete-note-button"
                                            onClick={() =>
                                                handleDelete(note._id)
                                            }
                                            disabled={
                                                downloadingNoteId !== null
                                            }
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </>

                )}

            </div>

        </main>

    );

};


export default Notes;
