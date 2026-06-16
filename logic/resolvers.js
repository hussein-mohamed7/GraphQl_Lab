import {users,posts,comments} from "../data/data.js";

export const resolvers = {

    Query: {

        getAllUsers() {
        return users;
        },

        getUserById(_, args) {
        return users.find(
            user => user.id === args.id
        );
        },

        getAllPosts() {
        return posts;
        },

        getPostById(_, args) {
        return posts.find(
            post => post.id === args.id
        );
        },

        getAllComments() {
        return comments;
        },

        getCommentById(_, args) {
        return comments.find(
            comment => comment.id === args.id
        );
        },

        getPostsByUser(_, args) {
        return posts.filter(
            post => post.userId === args.userId
        );
        }
    },

    Mutation: {

        addUser(_, args) {

        const user = {
            id: String(users.length + 1),
            ...args.input,
        };

        users.push(user);

        return user;
        },

        updateUser(_, args) {

        const user = users.find(
            user => user.id === args.id
        );

        if (!user) {
            throw new Error("User not found");
        }

        Object.assign(
            user,
            args.input
        );

        return user;
        },

        deleteUser(_, args) {

        const index = users.findIndex(
            user => user.id === args.id
        );

        if (index === -1) {
            throw new Error("User not found");
        }

        users.splice(index, 1);

        return "User deleted";
        },

        addPost(_, args) {

        const post = {
            id: String(posts.length + 1),
            ...args.input,
        };

        posts.push(post);

        return post;
        },

        updatePost(_, args) {

        const post = posts.find(
            post => post.id === args.id
        );

        if (!post) {
            throw new Error("Post not found");
        }

        Object.assign(
            post,
            args.input
        );

        return post;
        },

        deletePost(_, args) {

        const index = posts.findIndex(
            post => post.id === args.id
        );

        if (index === -1) {
            throw new Error("Post not found");
        }

        posts.splice(index, 1);

        return "Post deleted";
        },

        addComment(_, args) {

        const comment = {
            id: String(comments.length + 1),
            ...args.input,
        };

        comments.push(comment);

        return comment;
        },

        updateComment(_, args) {

        const comment = comments.find(
            comment => comment.id === args.id
        );

        if (!comment) {
            throw new Error("Comment not found");
        }

        Object.assign(
            comment,
            args.input
        );

        return comment;
        },

        deleteComment(_, args) {

        const index = comments.findIndex(
            comment => comment.id === args.id
        );

        if (index === -1) {
            throw new Error("Comment not found");
        }

        comments.splice(index, 1);

        return "Comment deleted";
        },
    },

    User: {

        posts(parent) {

        return posts.filter(
            post => post.userId === parent.id
        );
        },
    },

    Post: {

        user(parent) {

        return users.find(
            user => user.id === parent.userId
        );
        },

        comments(parent) {

        return comments.filter(
            comment =>
            comment.postId === parent.id
        );
        },
    },

    Comment: {

        user(parent) {

        return users.find(
            user => user.id === parent.userId
        );
        },

        post(parent) {

        return posts.find(
            post => post.id === parent.postId
        );
        },
    },
};