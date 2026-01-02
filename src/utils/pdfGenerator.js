import { jsPDF } from "jspdf";
import { getSettings } from "./storage";

export const generatePDF = (data) => {
    const doc = new jsPDF();
    const settings = getSettings();

    // Header Config
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(15, 23, 42);
    doc.text(settings.company || "SCP D'HUISSIERS DE JUSTICE", 20, 20);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(settings.name || "Maître Chevalier", 20, 26);
    doc.text(settings.address || "Adresse de l'étude", 20, 31);
    doc.text(`Tél: ${settings.phone || '-'} | Email: ${settings.email || '-'}`, 20, 36);

    // Title
    doc.setFontSize(22);
    doc.text("PROCES-VERBAL DE CONSTAT", 105, 55, { align: "center" });

    // Line separator
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(1.5);
    doc.line(20, 65, 190, 65);

    // Legal Premble
    doc.setFontSize(9);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(80);
    doc.text("L'an deux mille vingt-six,", 20, 75);

    // Meta Info
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);

    const today = new Date().toLocaleDateString('fr-FR');

    doc.text(`Le ${new Date(data.date).toLocaleDateString('fr-FR') || today}`, 20, 85);
    if (data.startTime) {
        doc.text(`De ${data.startTime} à ${data.endTime || '...'}`, 120, 85);
    }

    doc.text(`Lieu des constatations : ${data.address || 'Non renseigné'}`, 20, 92);

    // Requester
    doc.setFont("helvetica", "bold");
    doc.text(`A la demande de :`, 20, 105);
    doc.setFont("helvetica", "normal");
    doc.text(data.client || 'Client non spécifié', 20, 112);
    if (data.clientAddress) {
        doc.text(`Demeurant : ${data.clientAddress}`, 20, 117);
    }

    doc.setFont("helvetica", "bold");
    doc.text(`Je soussigné, ${settings.name || 'Maître ...'}, Commissaire de Justice,`, 20, 130);
    doc.setFont("helvetica", "normal");
    doc.text("Certifie avoir procédé aux constatations suivantes :", 20, 136);

    // Technical Means
    if (data.techMeans) {
        doc.setFontSize(9);
        doc.setFont("helvetica", "italic");
        doc.text(`Moyens techniques mis en œuvre : ${data.techMeans}`, 20, 142);
    }

    // Content Section
    doc.setFillColor(248, 250, 252);
    doc.rect(20, 148, 170, 10, 'F');

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text("CONSTATATIONS FACTUELLES", 25, 155);

    // Observations Text
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(0);

    const observationText = data.observations || "Aucune observation enregistrée.";
    const splitText = doc.splitTextToSize(observationText, 170);

    doc.text(splitText, 20, 170);

    // Attachments Note
    let yPos = 170 + (splitText.length * 5) + 10;

    if (data.files && data.files.length > 0) {
        doc.setFont("helvetica", "italic");
        doc.setTextColor(100);
        doc.text(`Nombre de pièces jointes annexées : ${data.files.length}`, 20, yPos);
        yPos += 10;
    }

    // Legal Disclaimer & Signature
    yPos += 20;
    if (yPos > 240) { doc.addPage(); yPos = 40; } // New page if distinct

    doc.setDrawColor(200);
    doc.setLineWidth(0.5);
    doc.line(20, yPos, 190, yPos);

    doc.setFontSize(9);
    doc.setTextColor(80);
    doc.text("Le présent procès-verbal de constat vaut titre de preuve et fait foi jusqu'à preuve du contraire.", 20, yPos + 10);
    doc.text("Fait pour servir et valoir ce que de droit.", 20, yPos + 15);

    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text("Signature et Sceau", 140, yPos + 30);

    // Signature Box
    doc.rect(130, yPos + 35, 60, 40);

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(9);
        doc.setTextColor(150);
        doc.text("Document généré par JustiBoard - Outil pour Commissaire de Justice", 105, 280, { align: "center" });
        doc.text(`Page ${i}/${pageCount}`, 190, 280, { align: "right" });
    }

    doc.save(`constat_${data.date || 'brouillon'}.pdf`);
};
