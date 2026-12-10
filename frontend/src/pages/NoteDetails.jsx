
import {
    useEffect,
    useState
} from "react";

import {
    Link,
    useParams
} from "react-router-dom";

import useAuth from "../context/useAuth";

import {
    getNote
} from "../services/noteService";

import generateNotesPdf from "../utils/generateNotesPdf";


const NoteDetails = () => {

    const {
        token
    } = useAuth();

    const {
        id
    } = useParams();

    const [
        note,
        setNote
    ] = useState(null);

    const [
        loading,
        setLoading
    ] = useState(true);

    const [
        error,
        setError
    ] = useState("");


    // Download generated notes as PDF
    const handleDownloadPdf = () => {

        if (!note) {
            return;
        }

        const pdfBlob = generateNotesPdf(note);

        const pdfUrl = URL.createObjectURL(pdfBlob);

        const link = document.createElement("a");

        link.href = pdfUrl;

        link.download = `${note.title || "NoteAI-Notes"}.pdf`;

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        setTimeout(() => {
            URL.revokeObjectURL(pdfUrl);
        }, 10000);
    };


    // Open generated notes in a new PDF tab
    
// Open generated notes in browser PDF viewer
const handleOpenPdf = () => {

    if (!note) {
        return;
    }

    try {

        const pdfBlob = generateNotesPdf(note);

        // Ensure the file has PDF MIME type
        const pdfFile = new Blob(
            [pdfBlob],
            { type: "application/pdf" }
        );

        const pdfUrl = URL.createObjectURL(pdfFile);

        const pdfWindow = window.open(pdfUrl, "_blank");

        if (!pdfWindow) {

            // Fallback if browser blocks popups
            const link = document.createElement("a");

            link.href = pdfUrl;

            link.download = `${note.title || "NoteAI-Notes"}.pdf`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

        }

        // Allow time for the browser PDF viewer to load
        setTimeout(() => {
            URL.revokeObjectURL(pdfUrl);
        }, 300000);

    } catch (error) {

        console.error("PDF opening error:", error);

        alert("Unable to open PDF. Please try downloading it.");

    }
};



    // Load note details from backend
    useEffect(() => {

        const loadNote = async () => {

            try {

                setLoading(true);

                setError("");

                const response = await getNote(id, token);

                setNote(response.data.note);

            } catch (error) {

                setError(
                    error.message || "Failed to load notes."
                );

            } finally {

                setLoading(false);

            }
        };

        if (token && id) {
            loadNote();
        }

    }, [id, token]);


    // Loading screen
    if (loading) {

        return (

            <div className="details-page">

                <div className="details-loading">

                    <div className="loading-spinner">
                    </div>

                    <h2>
                        Preparing your notes...
                    </h2>

                </div>

            </div>

        );
    }


    // Error screen
    if (error) {

        return (

            <div className="details-page">

                <div className="notes-container">

                    <div className="notes-error">
                        ⚠️ {error}
                    </div>

                    <Link
                        to="/notes"
                        className="back-notes-button"
                    >
                        ← Back to My Notes
                    </Link>

                </div>

            </div>

        );
    }


    if (!note) {
        return null;
    }


    return (

        <div className="details-page">

            <div className="details-container">


                {/* Back button */}

                <Link
                    to="/notes"
                    className="back-notes-button"
                >
                    ← Back to My Notes
                </Link>


                {/* Note Header */}

                <header className="note-header">

                    <div className="note-header-icon">
                        📘
                    </div>

                    <div>

                        <span className="notes-badge">
                            ✨ AI Generated Notes
                        </span>

                        <h1>
                            {note.title}
                        </h1>

                        {note.document && (

                            <p>

                                Generated from: {" "}

                                <strong>
                                    {note.document.originalFileName}
                                </strong>

                            </p>

                        )}

                    </div>

                </header>

                {/* PDF Actions */}

                <div className="notes-bottom-actions">

                    <button
                        className="primary-button"
                        onClick={handleOpenPdf}
                    >
                        📄 Open PDF
                    </button>

                    <button
                        className="primary-button"
                        onClick={handleDownloadPdf}
                    >
                        ⬇ Download PDF
                    </button>

                </div>

                {/* AI Summary */}

                <section className="summary-section">

                    <div className="section-title">

                        <span>
                            ✨
                        </span>

                        <h2>
                            AI Summary
                        </h2>

                    </div>

                    <p>
                        {note.summary}
                    </p>

                </section>


                {/* Key Points */}

                <section className="key-points-section">

                    <div className="section-title">

                        <span>
                            📌
                        </span>

                        <h2>
                            Key Points
                        </h2>

                    </div>

                    <div className="key-points-list">

                        {note.keyPoints?.map(
                            (point, index) => (

                                <div
                                    className="key-point"
                                    key={index}
                                >

                                    <span className="check-icon">
                                        ✓
                                    </span>

                                    <p>
                                        {point}
                                    </p>

                                </div>

                            )
                        )}

                    </div>

                </section>


                {/* Detailed Notes */}

                <section className="detailed-notes-section">

                    <div className="section-title">

                        <span>
                            📚
                        </span>

                        <h2>
                            Detailed Notes
                        </h2>

                    </div>

                    <div className="detailed-content">

                        {note.content
                            ?.split("\n")
                            .map((line, index) => {

                                const trimmed = line.trim();

                                // Empty lines
                                if (!trimmed) {

                                    return (

                                        <div
                                            key={index}
                                            className="content-space"
                                        />

                                    );
                                }


                                // Numbered headings
                                if (/^\d+\./.test(trimmed)) {

                                    return (

                                        <h3 key={index}>
                                            {trimmed}
                                        </h3>

                                    );
                                }


                                // Bullet points
                                if (
                                    trimmed.startsWith("•") ||
                                    trimmed.startsWith("-")
                                ) {

                                    return (

                                        <div
                                            key={index}
                                            className="content-bullet"
                                        >

                                            <span>
                                                •
                                            </span>

                                            <p>
                                                {trimmed.replace(/^[•-]\s*/, "")}
                                            </p>

                                        </div>

                                    );
                                }


                                // Normal paragraphs
                                return (

                                    <p key={index}>
                                        {trimmed}
                                    </p>

                                );

                            })}

                    </div>

                </section>

                
                



            </div>

        </div>

    );
};


export default NoteDetails;
