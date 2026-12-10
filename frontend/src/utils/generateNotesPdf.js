import { jsPDF } from "jspdf";

const generateNotesPdf = (note) => {
    const pdf = new jsPDF();

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const margin = 20;
    const maxWidth = pageWidth - margin * 2;
    let y = 25;

    const addText = (text, size = 11, bold = false) => {
        pdf.setFont("helvetica", bold ? "bold" : "normal");
        pdf.setFontSize(size);

        const lines = pdf.splitTextToSize(
            String(text || ""),
            maxWidth
        );

        lines.forEach((line) => {
            if (y > pageHeight - 20) {
                pdf.addPage();
                y = 20;
            }

            pdf.text(line, margin, y);
            y += size * 0.5 + 3;
        });

        y += 4;
    };

    addText("NoteAI - AI Generated Study Notes", 18, true);
    addText(note.title || "Generated Notes", 15, true);

    addText("AI Summary", 13, true);
    addText(note.summary || "No summary available.");

    addText("Key Points", 13, true);

    (note.keyPoints || []).forEach((point, index) => {
        addText(`${index + 1}. ${point}`);
    });

    addText("Detailed Notes", 13, true);
    addText(note.content || "No detailed content available.");

    pdf.setProperties({
        title: note.title || "NoteAI Generated Notes",
        subject: "AI Generated Study Notes",
        author: "NoteAI",
    });

    return pdf.output("blob");
};

export default generateNotesPdf;
