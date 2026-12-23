// validate.js: checks the data BEFORE it reaches the database.
// Return a message (text) when something is wrong, or null when all is fine.
// forUpdate = true means fields may be missing (PATCH sends only some).
function checkItem(body, forUpdate = false) {
  if (!body || typeof body !== "object") return "Send a JSON body";

  // TODO: replace "name" with your required text fields
  for (const field of ["name"]) {
    if (!forUpdate || body[field] !== undefined) {
      if (typeof body[field] !== "string" || body[field].trim() === "") {
        return field + " is required and cannot be empty";
      }
    }
  }
  // TODO: add number / date / true-false checks for your other fields
  return null;
}

module.exports = { checkItem };
