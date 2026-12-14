const path = "/libraries/7/books/42?view=short";
const url = new URL(path, "https://example.org");
const parts = url.pathname.split("/");
const [, , library, , book] = parts;
console.log("library", library, "book", book);
console.log("view", url.searchParams.get("view"));
