import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CommentText {
    commentId: number;
    commentPost: string;
    author: string;
}

export interface PostInformation {
    id: number;
    password: number;
    post: string;
    comment: CommentText[];
    commentBool: boolean;
    author: string;
}

interface PostContextType {
    postList: PostInformation[];
    setPostList: React.Dispatch<React.SetStateAction<PostInformation[]>>;
    postNumber: number;
    setPostNumber: React.Dispatch<React.SetStateAction<number>>;
    commentNumber: number;
    setCommentNumber: React.Dispatch<React.SetStateAction<number>>;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const PostProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [postList, setPostList] = useState<PostInformation[]>([{
        id: 9999999,
        password: 123,
        post: "반갑습니다",
        comment: [
            { commentId: 999999, commentPost: "댓글", author: "admin" },
            { commentId: 9999, commentPost: "댓글2", author: "admin" }
        ],
        commentBool: false,
        author: "admin"
    }]);
    
    const [postNumber, setPostNumber] = useState<number>(0);
    const [commentNumber, setCommentNumber] = useState<number>(0);

    return (
        <PostContext.Provider value={{ 
            postList, 
            setPostList, 
            postNumber, 
            setPostNumber,
            commentNumber,
            setCommentNumber
        }}>
            {children}
        </PostContext.Provider>
    );
};

export const usePost = () => {
    const context = useContext(PostContext);
    if (context === undefined) {
        throw new Error('usePost must be used within a PostProvider');
    }
    return context;
};
