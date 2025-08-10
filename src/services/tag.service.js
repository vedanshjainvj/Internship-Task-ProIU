import tagRepository from "../repository/tag.repository.js";
import APIError from "../utilities/apiError.js";
import statusCodeUtility from "../utilities/statusCodeUtility.js";

class TagService {

    async addTag(tag) {
        const tagResponse = await tagRepository.addTag(tag);
        if (!tagResponse) {
            throw new APIError(statusCodeUtility.BadRequest, "Failed to add tag");
        }
        return tagResponse;
    }

    async getAllTags() {
        const allTagResponse = await tagRepository.getAllTags();
        if (!allTagResponse) {
            throw new APIError(statusCodeUtility.BadRequest, "Failed to retrieve tags");
        }
        return allTagResponse;
    }

}

export default new TagService();
