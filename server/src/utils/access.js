const id = (v) => String(v?._id ?? v);
export const isOwner = (doc, userId) => id(doc.owner) === String(userId);
export const canAccess = (doc, userId) =>
  isOwner(doc, userId) || doc.sharedWith.some((u) => id(u) === String(userId));
