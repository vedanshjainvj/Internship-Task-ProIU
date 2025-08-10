import S3Service from '../utilities/awsS3.js';
import postService from '../services/post.service.js';
import ResponseHandler from '../utilities/apiResponse.js';
import statusCodeUtility from '../utilities/statusCodeUtility.js';

const messages = {
    post: {
        created: "Post created successfully",
        errorCreate: "Error creating post",
        uploadFailed: "Failed to upload file",
        requiredFields: "Title, description, and image are required to create a post",
        fetched: "Posts fetched successfully",
        searched: "Search results fetched successfully",
        tagFiltered: "Tag filtered posts fetched successfully"
    },
};

class PostController {

    // --------------- Add Post --------------- //
    async addPostController(request, response) {
        const { title, desc, tags } = request.body;

        if (!title || !desc || !request.file) {
            return ResponseHandler(
                statusCodeUtility.BadRequest,
                messages.post.requiredFields,
                null,
                response
            );
        }

        const fileToUpload = request.file;
        const imageUrl = await S3Service.uploadFileToS3(fileToUpload, fileToUpload.mimetype.split('/')[0]);

        if (!imageUrl) {
            return ResponseHandler(
                statusCodeUtility.InternalServerError,
                messages.post.uploadFailed,
                null,
                response
            );
        }

        try {
            const postResponse = await postService.createPost({
                title,
                desc,
                image: imageUrl,
                tags: tags || [],
            });

            ResponseHandler(
                statusCodeUtility.Created,
                messages.post.created,
                postResponse,
                response
            );
        } catch (error) {
            await S3Service.deleteFileFromS3(imageUrl);
            throw error;
        }
    }

    // --------------- Get All Posts with Pagination --------------- //
    async getAllPostsController(request, response) {
        const { allPostResponse, pagination } = await postService.getAllPostWithPagination(request.query);
        ResponseHandler(
            statusCodeUtility.Success,
            messages.post.fetched,
            {
                posts: allPostResponse,
                pagination
            },
            response
        );
    }

    // --------------- Get All Posts --------------- //
    async getAllPost(request, response) {
        const allPost = await postService.getAllPost();
        ResponseHandler(
            statusCodeUtility.Success,
            messages.post.fetched,
            { posts: allPost },
            response
        );
    }

    // --------------- Search Posts --------------- //
    async searchPostsController(request, response) {
        const result = await postService.searchPosts(request.query);
        ResponseHandler(
            statusCodeUtility.Success,
            messages.post.searched,
            result,
            response
        );
    }

    // --------------- Get Posts By Tags --------------- //
    async getPostsByTagsController(request, response) {
        const result = await postService.getPostsByTags(request.query);
        ResponseHandler(
            statusCodeUtility.Success,
            messages.post.tagFiltered,
            result,
            response
        );
    }
}

export default new PostController();