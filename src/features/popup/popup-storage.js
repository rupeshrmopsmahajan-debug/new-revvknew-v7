const HIDE_MS = 24 * 60 * 60 * 1000; // a seen banner stays hidden for a day

const storageKey = (id) => `popup:${id}`;

export const seenRecently = (id) => {
  try {
    return Date.now() - Number(localStorage.getItem(storageKey(id))) < HIDE_MS;
  } catch {
    return false;
  }
};

export const markSeen = (id) => {
  try {
    localStorage.setItem(storageKey(id), String(Date.now()));
  } catch {
    // storage blocked: the banner simply shows again next visit
  }
};
