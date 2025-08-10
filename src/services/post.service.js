import postRepository from "../repository/post.repository.js";
import tagRepository from "../repository/tag.repository.js";
import APIError from "../utilities/apiError.js";
import statusCodeUtility from "../utilities/statusCodeUtility.js";
import { getPagination } from "../utilities/paginationUtility.js";

class PostService {
    async createPost(data) {
        let tagIds = [];
        
        if (data.tags && data.tags.length > 0) {
            if (typeof data.tags === 'string') {
                data.tags = data.tags.split(',').map(tag => tag.trim());
            }
            
            const tags = await tagRepository.findOrCreateTags(data.tags);
            tagIds = tags.map(tag => tag._id);
        }
        
        const postData = {
            ...data,
            tags: tagIds
        };
        
        const postResponse = await postRepository.createPost(postData);
        if (!postResponse) {
            throw new APIError(statusCodeUtility.BadRequest, "Post creation failed");
        }
        return postResponse;
    }

    async getAllPostWithPagination(query) {
        const totalItems = await postRepository.countPost(query);
        const { skip, limit, page, totalPages } = getPagination(query, totalItems);
        const allPostResponse = await postRepository.getAllPostWithPagination(skip, limit, query);
        
        if (!allPostResponse) {
            throw new APIError(statusCodeUtility.NotFound, "Posts not found");
        }
        
        return {
            allPostResponse,
            pagination: {
                page,
                limit,
                totalPages,
                totalItems
            }
        };
    }

    async getAllPost() {
        const allpost = await postRepository.getAllPosts();
        if (!allpost) {
            throw new APIError(statusCodeUtility.NotFound, "Posts not found");
        }
        return allpost;
    }

    async searchPosts(query) {
        const { search } = query;
        if (!search) {
            throw new APIError(statusCodeUtility.BadRequest, "Search keyword is required");
        }
        
        const totalItems = await postRepository.countSearchPosts(search);
        const { skip, limit, page, totalPages } = getPagination(query, totalItems);
        const searchResults = await postRepository.searchPosts(search, skip, limit);
        
        return {
            posts: searchResults,
            pagination: {
                page,
                limit,
                totalPages,
                totalItems
            }
        };
    }

    async getPostsByTags(query) {
        const { tags } = query;
        if (!tags) {
            throw new APIError(statusCodeUtility.BadRequest, "Tags are required");
        }
        
        const tagArray = Array.isArray(tags) ? tags : tags.split(',');
        const tagObjects = await tagRepository.getTagsByNames(tagArray);
        const tagIds = tagObjects.map(tag => tag._id);
        
        if (tagIds.length === 0) {
            throw new APIError(statusCodeUtility.NotFound, "No posts found for given tags");
        }
        
        const totalItems = await postRepository.countPostsByTags(tagIds);
        const { skip, limit, page, totalPages } = getPagination(query, totalItems);
        const posts = await postRepository.getPostsByTags(tagIds, skip, limit);
        
        return {
            posts,
            pagination: {
                page,
                limit,
                totalPages,
                totalItems
            }
        };
    }
}

export default new PostService();