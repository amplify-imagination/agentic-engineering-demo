// Issue: slugify duplicated here and in strings.js.
function slugify(s) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
}
function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
module.exports = { slugify, capitalize };
