import TagModel from "../models/tag.model.js";

class TagRepository {
    async addTag(tag) {
        return await TagModel.create({ tag: tag.toLowerCase().trim() });
    }

    async getAllTags() {
        return await TagModel.find();
    }

    async getTagsByIds(tagIds) {
        return await TagModel.find({ _id: { $in: tagIds } });
    }

    async getTagsByNames(tagNames) {
        return await TagModel.find({ 
            tag: { $in: tagNames.map(name => name.toLowerCase().trim()) } 
        });
    }

    async findOrCreateTags(tagNames) {
        const existingTags = await this.getTagsByNames(tagNames);
        const existingTagNames = existingTags.map(tag => tag.tag);
        
        const newTagNames = tagNames
            .map(name => name.toLowerCase().trim())
            .filter(name => !existingTagNames.includes(name));
        
        const newTags = await Promise.all(
            newTagNames.map(name => this.addTag(name))
        );
        
        return [...existingTags, ...newTags];
    }
}

export default new TagRepository();