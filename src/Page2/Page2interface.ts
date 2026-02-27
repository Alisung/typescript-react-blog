
export interface commnetText {
    commentId : number,
    commentPost : string,
    author : string
}
export interface postinfomation {
    id : number;
    password : number;
    post : string;
    comment : commnetText[];
    commentBool : boolean;
    author : string;
}