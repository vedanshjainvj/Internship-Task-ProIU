import tagService from "../services/tag.service.js";
import APIError from "../utilities/apiError.js";
import ResponseHandler from "../utilities/apiResponse.js";
import statusCodeUtility from "../utilities/statusCodeUtility.js";

class TagController {

    // --------------- Add Tag --------------- //
    async addTagController(request, response) {
        const { tag } = request.body;
        const tagResponse = await tagService.addTag(tag);
        if (!tagResponse) {
            throw new APIError(statusCodeUtility.BadRequest, "Failed to add tag");
        }
        ResponseHandler(statusCodeUtility.Created, "Tag added successfully", tagResponse, response);
    }

    // --------------- Get All Tags --------------- //
    async getAllTagsController(request, response) {
        const allTagsResponse = await tagService.getAllTags();
        if (!allTagsResponse) {
            throw new APIError(statusCodeUtility.BadRequest, "Failed to retrieve tags");
        }
        ResponseHandler(statusCodeUtility.Success, "Tags retrieved successfully", allTagsResponse, response);
    }

}

export default new TagController();