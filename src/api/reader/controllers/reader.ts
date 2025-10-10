/**
 * reader controller
 */

import { factories } from "@strapi/strapi";
import { Context } from "koa";

export default factories.createCoreController(
  "api::reader.reader",
  ({ strapi }) => ({
    async findByDocumentId(ctx: Context) {
      try {
        const { documentId } = ctx.params as { documentId?: string };
        if (!documentId) {
          return ctx.badRequest("Missing documentId param");
        }

        const { populate } = ctx.query as {
          populate?: string;
        };

        let populateOption: any = {};
        if (populate === "*") {
          populateOption = true;
        } else if (populate) {
          try {
            populateOption = JSON.parse(populate);
          } catch (error) {
            populateOption = populate;
          }
        }

        const result = await strapi.db.query("api:reader.reader").findOne({
          where: {
            documentId: { $documentId: documentId },
          },
          populate: populateOption,
        });

        return {
          data: result,
        };
      } catch (error) {
        strapi.log.error(error);
        return ctx.internalServerError("Something went wrong");
      }
    },
  })
);
