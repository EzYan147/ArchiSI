import { documentsData, drawingsData } from "./document.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getDocuments(query) {
  const category = query.get("category");
  const status = query.get("status");

  let documents = clone(documentsData);

  if (category) {
    documents = documents.filter((item) => item.category === category);
  }

  if (status) {
    documents = documents.filter((item) => item.status === status);
  }

  return documents;
}

export function getDrawings(query) {
  const discipline = query.get("discipline");

  let drawings = clone(drawingsData);

  if (discipline) {
    drawings = drawings.filter((item) => item.discipline === discipline);
  }

  return drawings;
}
