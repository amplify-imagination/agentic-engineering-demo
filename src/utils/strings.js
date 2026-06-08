// Issue: same slugify copy-pasted from format.js.
function slugify(str) {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
}
module.exports = { slugify };
