// Mirrors the original onerror="this.style.display='none'" on hero/spotlight photos
export const hideBroken = (e) => {
  e.currentTarget.style.display = 'none';
};
