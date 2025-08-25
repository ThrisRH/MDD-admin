/**
 * blog controller (TypeScript với populate)
 */
import { factories } from "@strapi/strapi";
import { Context } from "koa";

export default factories.createCoreController("api::blog.blog", ({ strapi }) => ({
  async findByTitle(ctx: Context) {
    try {
      const { title } = ctx.params as { title?: string };
      if (!title) {
        return ctx.badRequest("Missing title param");
      }

      // Lấy query
      const { page = "1", pageSize = "10", populate } = ctx.query as {
        page?: string;
        pageSize?: string;
        populate?: string;
      };

      const pageNum = Math.max(1, parseInt(page, 10));
      const pageSizeNum = Math.max(1, parseInt(pageSize, 10));

      // Xử lý populate
      let populateOption: any = {};
      if (populate === "*") {
        populateOption = true;
      } else if (populate) {
        try {
          populateOption = JSON.parse(populate);
        } catch {
          populateOption = populate;
        }
      }

      const total = await strapi.db.query("api::blog.blog").count({
        where: { title: { $containsi: title }, publishedAt: { $notNull: true } },
      });

      const pageCount = Math.ceil(total / pageSizeNum);
      const safePage = pageNum > pageCount ? pageCount : pageNum;
      const start = (safePage - 1) * pageSizeNum;

      const entries = await strapi.db.query("api::blog.blog").findMany({
        where: {
          title: { $containsi: title },
          publishedAt: { $notNull: true },
        },
        populate: populateOption,
        limit: pageSizeNum,
        offset: start,
      });

      return {
        data: entries,
        meta: {
          pagination: {
            page: safePage,
            pageSize: pageSizeNum,
            pageCount,
            total,
          },
        },
      };
    } catch (error) {
      strapi.log.error(error);
      return ctx.internalServerError("Something went wrong");
    }
  },
  async findBySlug(ctx: Context) {
  try {
    const { slug } = ctx.params as { slug?: string };
    if (!slug) return ctx.badRequest("Missing slug param");

    // Nested populate object
    const populateOption = {
      subContent: true,
      cate: {
        populate: {
          blogs: true,
        },
      },
      optionImage: {
        populate: {
          image: true,
        },
      },
      cover: true,
    };

    const entry = await strapi.db.query("api::blog.blog").findOne({
      where: { slug, publishedAt: { $notNull: true } },
      populate: populateOption,
    });

    if (!entry) return ctx.notFound("Blog not found");

    // Lấy URL cover nếu cần
    const coverUrl =
      entry.cover?.url ||
      entry.cover?.formats?.medium?.url ||
      entry.cover?.formats?.thumbnail?.url ||
      null;

    return {
      data: entry,
      meta: {
        title: entry.title,
        description: entry.seoDescription || entry.excerpt || entry.description || "",
        image: coverUrl ? `${strapi.config.get("server.url")}${coverUrl}` : null,
      },
    };
  } catch (error) {
    strapi.log.error(error);
    return ctx.internalServerError("Something went wrong");
  }
}


}));
