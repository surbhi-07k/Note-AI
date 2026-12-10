
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import useAuth from "../context/useAuth";

import {
    uploadDocument,
    getDocuments,
    deleteDocument
} from "../services/documentService";

import {
    generateNotes,
    getNotes
} from "../services/noteService";
import generateNotesPdf from "../utils/generateNotesPdf";

const Dashboard = () => {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();

    const [uploading, setUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [generatingId, setGeneratingId] = useState(null);
    const [error, setError] = useState("");

    // Load uploaded PDF documents
    useEffect(() => {
        const loadDocuments = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getDocuments(token);

                setDocuments(
                    response.data?.documents || []
                );
            } catch (error) {
                setError(
                    error.message || "Failed to load documents"
                );
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            loadDocuments();
        }
    }, [token]);

    // Upload PDF
    const handleUpload = async (event) => {
        event.preventDefault();

        if (!selectedFile) {
            setError("Please select a PDF file first.");
            return;
        }

        if (selectedFile.type !== "application/pdf") {
            setError("Only PDF files are allowed.");
            return;
        }

        if (selectedFile.size > 10 * 1024 * 1024) {
            setError("PDF size must be less than 10 MB.");
            return;
        }

        try {
            setUploading(true);
            setError("");

            await uploadDocument(selectedFile, token);

            setSelectedFile(null);

            // Refresh uploaded documents
            const response = await getDocuments(token);

            setDocuments(
                response.data?.documents || []
            );
        } catch (error) {
            setError(
                error.message || "Failed to upload PDF."
            );
        } finally {
            setUploading(false);
        }
    };

    // Generate AI Notes and automatically open PDF
    const handleGenerateNotes = async (document) => {
    // Open a blank tab immediately to avoid popup blockers
    const pdfWindow = window.open("", "_blank");

    try {
        setGeneratingId(document._id);
        setError("");

        if (pdfWindow) {
            pdfWindow.document.write(`
                <html>
                    <head>
                        <title>Generating AI Notes...</title>
                    </head>
                    <body style="
                        font-family: Arial;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 90vh;
                    ">
                        <h2>Generating your AI Notes...</h2>
                    </body>
                </html>
            `);

            pdfWindow.document.close();
        }

        // Step 1: Generate AI Notes
        await generateNotes(document._id, token);

        // Step 2: Fetch saved notes
        const notesResponse = await getNotes(token);

        const notes = notesResponse.data?.notes || [];

        // Step 3: Find the note belonging to this document
        const generatedNote = notes.find((note) => {
            const noteDocumentId =
                note.document?._id || note.document;

            return (
                String(noteDocumentId) === String(document._id)
            );
        });

        // Step 4: Check whether the note exists
        if (!generatedNote) {
            if (pdfWindow && !pdfWindow.closed) {
                pdfWindow.close();
            }

            alert(
                "AI notes generated. Please open My Notes to view them."
            );

            navigate("/notes");
            return;
        }

        // Step 5: Generate PDF
        const pdfBlob = generateNotesPdf(generatedNote);

        const pdfUrl = URL.createObjectURL(pdfBlob);

        // Step 6: Open PDF automatically
        if (pdfWindow && !pdfWindow.closed) {
            pdfWindow.location.href = pdfUrl;
        } else {
            // Download if browser blocks the popup
            const link = document.createElement("a");

            link.href = pdfUrl;
            link.download = `${generatedNote.title || "NoteAI-Notes"}.pdf`;

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }

        // Release temporary PDF URL later
        setTimeout(() => {
            URL.revokeObjectURL(pdfUrl);
        }, 60000);

        alert("AI notes generated successfully!");

    } catch (error) {
        if (pdfWindow && !pdfWindow.closed) {
            pdfWindow.close();
        }

        setError(
            error.message || "Failed to generate AI notes"
        );
    } finally {
        setGeneratingId(null);
    }
};

    // Delete uploaded PDF
    const handleDelete = async (documentId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this PDF?"
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");

            await deleteDocument(documentId, token);

            setDocuments((previousDocuments) =>
                previousDocuments.filter(
                    (document) => document._id !== documentId
                )
            );
        } catch (error) {
            setError(
                error.message || "Failed to delete document"
            );
        }
    };

    // Logout
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <main className="dashboard-page">
            <div className="dashboard-container">

                {/* Dashboard Header */}
                <div className="dashboard-header">
                    <div>
                        <h1>
                            Welcome, {user?.name || user?.username}
                        </h1>

                        <p>
                            Your AI Notes Dashboard
                        </p>
                    </div>

                    <button
                        className="dashboard-logout"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="dashboard-error">
                        {error}
                    </div>
                )}

                {/* Documents Section */}
                <section className="documents-section">

                    <div className="section-header">
                        <div>
                            <h2>Your Documents</h2>

                            <p>
                                Upload PDFs, generate AI notes,
                                and manage your study material.
                            </p>
                        </div>

                        <button
                            className="primary-button"
                            onClick={() => navigate("/notes")}
                        >
                            📚 My Notes
                        </button>
                    </div>

                    {/* Loading */}
                    {loading ? (
                        <div className="dashboard-loading">
                            Loading documents...
                        </div>
                    ) : documents.length === 0 ? (

                        /* Empty State */
                        <div className="dashboard-empty">

                            <div className="document-icon">
                                📄
                            </div>

                            <h3>
                                No PDFs uploaded yet
                            </h3>

                            <p>
                                Upload your first PDF to create
                                AI-powered study notes.
                            </p>

                            <form
                                onSubmit={handleUpload}
                                className="dashboard-upload-form"
                            >
                                <input
                                    type="file"
                                    accept=".pdf,application/pdf"
                                    onChange={(event) =>
                                        setSelectedFile(
                                            event.target.files?.[0] || null
                                        )
                                    }
                                />

                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={
                                        uploading || !selectedFile
                                    }
                                >
                                    {uploading
                                        ? "Uploading..."
                                        : "Upload PDF"}
                                </button>
                            </form>
                        </div>

                    ) : (

                        /* Uploaded Documents */
                        <div className="documents-grid">

                            {documents.map((document) => (
                                <div
                                    className="document-card"
                                    key={document._id}
                                >

                                    <div className="document-icon">
                                        📄
                                    </div>

                                    <div className="document-info">

                                        <h3>
                                            {document.title}
                                        </h3>

                                        <p>
                                            {document.originalFileName}
                                        </p>

                                        <span className="document-status">
                                            Status: {document.status}
                                        </span>

                                    </div>

                                    <div className="document-actions">

                                        {document.status === "completed" && (
                                            <button
                                                className="generate-notes-button"
                                                onClick={() =>
                                                    handleGenerateNotes(document)
                                                }
                                                disabled={
                                                    generatingId !== null
                                                }
                                            >
                                                {generatingId === document._id
                                                    ? "Generating..."
                                                    : "✨ Generate AI Notes"}
                                            </button>
                                        )}

                                        <button
                                            className="delete-document-button"
                                            onClick={() =>
                                                handleDelete(document._id)
                                            }
                                            disabled={
                                                generatingId !== null
                                            }
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>
                            ))}

                        </div>
                    )}

                </section>

            </div>
        </main>
    );
};

export default Dashboard;
