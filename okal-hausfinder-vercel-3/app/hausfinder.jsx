// React Komponente aus dem Chat
import { useState } from "react";

const houses = [
  { name: "Stadtvilla 23", type: "Stadtvilla", area: 203.81, rooms: 6, roof: "Walmdach", einlieger: false },
  { name: "Design 16", type: "Designhaus", area: 167.48, rooms: 6, roof: "Satteldach", einlieger: false },
  { name: "Bungalow 4", type: "Bungalow", area: 168.22, rooms: 6, roof: "Flachdach", einlieger: true },
  { name: "Stadtvilla 16", type: "Stadtvilla", area: 186.54, rooms: 6, roof: "Walmdach", einlieger: false },
  { name: "Bungalow 2", type: "Bungalow", area: 118.24, rooms: 4, roof: "Walmdach", einlieger: false }
];

export default function Hausfinder() {
  const [pdfText, setPdfText] = useState("");
  const [matches, setMatches] = useState([]);

  function extractValues(text) {
    const wohnfläche = parseFloat(text.match(/Wohnfl.*?:\s*(\d+)/)?.[1] || 0);
    const zimmer = parseInt(text.match(/Zimmer.*?:\s*(\d+)/)?.[1] || 0);
    const einlieger = /Einliegerwohnung.*?([✓xX]|ja)/i.test(text);
    const haustyp = /Stadtvilla/.test(text)
      ? "Stadtvilla"
      : /Bungalow/.test(text)
      ? "Bungalow"
      : /Design|Einfamilienhaus/.test(text)
      ? "Designhaus"
      : "";
    const dachform = /Walmdach/.test(text)
      ? "Walmdach"
      : /Satteldach/.test(text)
      ? "Satteldach"
      : /Flachdach/.test(text)
      ? "Flachdach"
      : "";

    const gefiltert = houses.filter(
      (haus) =>
        haus.area >= wohnfläche &&
        haus.rooms >= zimmer &&
        (!einlieger || haus.einlieger === true) &&
        (!haustyp || haus.type === haustyp) &&
        (!dachform || haus.roof === dachform)
    );
    return gefiltert;
  }

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const text = reader.result.toString();
      setPdfText(text);
      const result = extractValues(text);
      setMatches(result);
    };
    reader.readAsText(file); // In echter App: OCR- oder PDF-Text extrahieren
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>OKAL Hausfinder (mit Analyse)</h1>
      <input type="file" accept=".txt,.pdf,.jpg,.png" onChange={handleUpload} />
      <div>
        {matches.map((haus, index) => (
          <div key={index} style={{ marginTop: 20, border: "1px solid #ccc", padding: 10 }}>
            <p><strong>{haus.name}</strong></p>
            <p>Typ: {haus.type}</p>
            <p>Wohnfläche: {haus.area} m²</p>
            <p>Zimmer: {haus.rooms}</p>
            <p>Dachform: {haus.roof}</p>
            <p>Einliegerwohnung: {haus.einlieger ? "Ja" : "Nein"}</p>
          </div>
        ))}
      </div>
      {pdfText && (
        <div style={{ marginTop: 20 }}>
          <h3>Ausgelesener Text:</h3>
          <textarea value={pdfText} readOnly rows={10} style={{ width: "100%" }} />
        </div>
      )}
    </div>
  );
}