export function serializeDocument(document) {
  if (!document) {
    return null;
  }

  const plain = document.toObject ? document.toObject() : document;
  const { _id, __v, ...rest } = plain;
  return { id: _id ? String(_id) : plain.id, ...rest };
}
