import gql from "graphql-tag";

export const typeDefs = gql`

type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post]
    }

    type Post {
    id: ID!
    title: String!
    content: String!
    user: User
    comments: [Comment]
    }

    type Comment {
    id: ID!
    text: String!
    user: User
    post: Post
    }

    input AddUserInput {
    name: String!
    email: String!
    }

    input UpdateUserInput {
    name: String
    email: String
    }

    input AddPostInput {
    title: String!
    content: String!
    userId: ID!
    }

    input UpdatePostInput {
    title: String
    content: String
    }

    input AddCommentInput {
    text: String!
    userId: ID!
    postId: ID!
    }

    input UpdateCommentInput {
    text: String
    }

    type Query {
    getAllUsers: [User]
    getUserById(id: ID!): User
    getAllPosts: [Post]
    getPostById(id: ID!): Post
    getAllComments: [Comment]
    getCommentById(id: ID!): Comment
    getPostsByUser(userId: ID!): [Post]
    }

    type Mutation {

    addUser(input: AddUserInput!): User

    updateUser(
        id: ID!,
        input: UpdateUserInput!
    ): User

    deleteUser(id: ID!): String

    addPost(input: AddPostInput!): Post

    updatePost(
        id: ID!,
        input: UpdatePostInput!
    ): Post

    deletePost(id: ID!): String

    addComment(
        input: AddCommentInput!
    ): Comment

    updateComment(
        id: ID!,
        input: UpdateCommentInput!
    ): Comment

    deleteComment(id: ID!): String
    }
`;