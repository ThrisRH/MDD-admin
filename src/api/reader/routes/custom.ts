export default {
  routes: [
    {
      method: "GET",
      path: "/reader/by-docId/:documentId",
      handler: "reader.findByDocumentId",
      config: {
        auth: {
          scope: ["authenticated"],
        },
      },
    },
  ],
};
