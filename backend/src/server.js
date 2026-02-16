import { createApp } from "./app.js";

createApp().listen(3000, () => {
  console.log("Backend on http://localhost:3000");
  console.log("Remote XML: http://localhost:3000/remote/documents.xml");
});
