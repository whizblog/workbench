import { loadPosts } from '../../lib/whiz.mjs';
import { validateEntries } from '../../lib/model.mjs';
export const starter = 'workbench',
  title = 'Workbench',
  description =
    'A three-pane API reference with endpoint metadata, code tabs, and example responses.';
let pending;
export const getPosts = () =>
  (pending ??= loadPosts(starter, { ...process.env, ...import.meta.env }).then(
    validateEntries,
  ));
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
