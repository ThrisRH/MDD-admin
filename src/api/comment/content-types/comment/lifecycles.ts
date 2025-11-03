export default {
  async afterCreate(event) {
    console.log("✅ Comment lifecycle triggered", event.result);
    const { result } = event;

    try {
      // Lấy comment kèm blog + author
      const fullComment = await strapi.db
        .query("api::comment.comment")
        .findOne({
          where: { id: result.id },
          populate: {
            blog: {
              populate: ["author"],
            },
            reader: true,
          },
        });

      // Nếu blog hoặc author chưa tồn tại => KHÔNG tạo notification
      if (
        !fullComment?.blog ||
        !fullComment.blog.author ||
        !fullComment.blog?.publishedAt
      ) {
        console.log("⚠️ Cannot create notification: missing blog or author");
        return;
      }

      // Sử dụng documentId cho blog (Strapi 5 sử dụng documentId)
      const blogId = fullComment.blog.id;

      // Tạo message để kiểm tra duplicate
      const message = `${fullComment.reader.Fullname || "Một người đọc"} đã bình luận: "${fullComment.content}"`;

      // Kiểm tra xem notification đã tồn tại chưa (tránh duplicate)
      const exists = await strapi.db
        .query("api::notification.notification")
        .findOne({
          where: {
            blog: blogId,
            message: message,
          },
        });

      if (exists) {
        console.log("⚠️ Notification already exists, skipping");
        return;
      }

      // Tạo thông báo
      await strapi.db.query("api::notification.notification").create({
        data: {
          message: message,
          blog: blogId,
          type: "COMMENT",
          isRead: false,
        },
      });

      console.log("✅ Notification created successfully");
    } catch (error) {
      console.error("❌ Error creating notification:", error);
    }
  },
};
