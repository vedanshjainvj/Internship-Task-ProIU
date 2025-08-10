import PostModel from "../models/post.model.js";

class PostRepository {
    
    async countPost(query = {}) {
        const filter = this.buildFilter(query);
        return await PostModel.countDocuments(filter);
    }

    async createPost(data) {
        return await PostModel.create(data);
    }

    async getAllPosts() {
        return await PostModel.find({}).populate('tags');
    }

    async getAllPostWithPagination(skip, limit, query = {}) {
        const filter = this.buildFilter(query);
        const sortOptions = this.buildSort(query);
        
        return await PostModel.find(filter)
            .populate('tags')
            .skip(skip)
            .limit(limit)
            .sort(sortOptions);
    }

    async searchPosts(keyword, skip, limit) {
        const searchQuery = {
            $or: [
                { title: { $regex: keyword, $options: 'i' } },
                { desc: { $regex: keyword, $options: 'i' } }
            ]
        };
        
        return await PostModel.find(searchQuery)
            .populate('tags')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
    }

    async countSearchPosts(keyword) {
        const searchQuery = {
            $or: [
                { title: { $regex: keyword, $options: 'i' } },
                { desc: { $regex: keyword, $options: 'i' } }
            ]
        };
        return await PostModel.countDocuments(searchQuery);
    }

    async getPostsByTags(tagIds, skip, limit) {
        return await PostModel.find({ tags: { $in: tagIds } })
            .populate('tags')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
    }

    async countPostsByTags(tagIds) {
        return await PostModel.countDocuments({ tags: { $in: tagIds } });
    }

    buildFilter(query) {
        const filter = {};
        
        if (query.tags) {
            const tagIds = Array.isArray(query.tags) ? query.tags : [query.tags];
            filter.tags = { $in: tagIds };
        }
        
        if (query.search) {
            filter.$or = [
                { title: { $regex: query.search, $options: 'i' } },
                { desc: { $regex: query.search, $options: 'i' } }
            ];
        }
        
        return filter;
    }

    buildSort(query) {
        const sortOptions = {};
        
        if (query.sortBy) {
            const sortOrder = query.sortOrder === 'asc' ? 1 : -1;
            sortOptions[query.sortBy] = sortOrder;
        } else {
            sortOptions.createdAt = -1;
        }
        
        return sortOptions;
    }
}

export default new PostRepository();