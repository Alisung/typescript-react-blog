import { useEffect, useState } from "react"
import Headers from "../Header/Headers"
import { styled } from "styled-components";
import "./PageStyle.css"

interface commnetText {
    commentId : number,
    commentPost : string
}
export interface postinfomation {
    id : number;
    password : number;
    post : string;
    comment : commnetText[];
    commentBool : boolean;
}

const Page2 : React.FC = ()=> {

    const [post_List, set_post_List] = useState<postinfomation[]>([{
        id : 9999999,
        password : 123,
        post : "반갑습니다",
        comment : [{commentId : 99999, commentPost : "댓글"},{commentId : 9999, commentPost :"댓글2"}],
        commentBool : false
    },
    ])

    const [input_Text,set_Input_Text] = useState<string>("")
    const [correct_Post, set_Correct_Post]= useState<string>("")
    const [comment_Update_Bool, set_Comment_Update_Bool] = useState<boolean>(false)
    const [correct_Refresh,set_correct_Refresh] = useState<Boolean>(true)
    const [post_comment, set_Post_Comment] = useState<Boolean>(true)
    const [comment_Input_Text,set_Comment_Input_Text] = useState<string>("")
    const [correcation_Comment_Text, set_Correaction_Comment_Text] = useState<string>("")
    const [comment_Number, set_Comment_Number] = useState<number>(0)
    const [post_Number, set_Post_Number] = useState<number>(0)
    const [bool_Update, set_Bool_Update] = useState<boolean>(false)
    const [comment_Toggle2, set_Comment_Toggle2] = useState<boolean>(false)
    const [comment_Toggle3, set_Comment_Toggle3] = useState<boolean>(false)
    const [comment_Bool_Number, set_Comment_Bool_Number] = useState<number>(0)

    const post_Add = () => {
        set_post_List(post_List.concat({id:post_Number, password:123, post:input_Text, comment:[], commentBool :false}))
        set_Post_Number(post_Number+1)
    }
    const deletePost = (id : number) => {
        set_post_List(post_List.filter((text) => text.id !== id))
    }

    const correctionPost = (text : number) => {
        post_List.map((post)=> {
            if(post.id === text) {
                post.post = correct_Post
                set_correct_Refresh(!correct_Refresh);
                console.log("확인",post.post)
            }})
    }

    const post_Boolean = (text2 : number) => {
        
        post_List&&post_List.map((bool1) => {
            
            if(bool1.id !== text2) {
                bool1.commentBool = false
                set_Comment_Toggle3(!comment_Toggle3)
            } else if (bool1.id === text2) {
                bool1.commentBool = true
                set_Comment_Toggle3(!comment_Toggle3)
            }
            set_Comment_Bool_Number(1)

            
            })
    }

    const textInput =(event:React.ChangeEvent<HTMLInputElement>) => {
        set_Input_Text(event.target.value)
    }
    const correaction_Input = (event:React.ChangeEvent<HTMLInputElement>) => {
        set_Correct_Post(event.target.value)
        // set_Post_Update_Text(post_Update_Text)
    }
     const comment_Input = (event:React.ChangeEvent<HTMLInputElement>) => {
        set_Comment_Input_Text(event.target.value)
    }

     const correacation_Input_comment = (event:React.ChangeEvent<HTMLInputElement>) => {
        set_Correaction_Comment_Text(event.target.value)
    }
    useEffect (()=> {
       

    })

    return (<>
    <Headers></Headers>
    <div className="postAdd1">
        <input className="postaddtext"type="text" value={input_Text} onChange={textInput} placeholder="게시물추가하기"></input>
        <button className="postaddbutton" onClick={() => {
                post_Add()
                set_Input_Text("")
                }}>게시물추가하기</button>
    </div>

    {post_List && post_List.map ((menu2)=> {
        return(
            <>
            <div className="postMenu">
            <ul className="postli">
                <li>{menu2.post}</li>
            </ul>
            
            <div className="postButton">
                
            
            <button className="buttonpostdelete"onClick={() => {
                deletePost(menu2.id)
                set_Bool_Update(false)
                set_Comment_Toggle2(false)
                set_Comment_Update_Bool(false)
            }
            }>게시물삭제</button>
            <button className="buttonpostupdate" onClick={() => {
                set_Bool_Update(!bool_Update)
                let sesstion_Post_Id : string= String(menu2.id) 
                sessionStorage.setItem("post_number", sesstion_Post_Id)
                set_Correaction_Comment_Text("")
                set_Comment_Update_Bool(false)
                set_Correct_Post("")
                set_Comment_Input_Text("")
                set_Comment_Toggle2(false)
            }
                
                }>게시물수정</button>
            
            <button className="buttoncommentadd" onClick={() => {
                set_Comment_Toggle2(!comment_Toggle2)
                let sesstion_Id : string= String(menu2.id)
                sessionStorage.setItem("post_Comment_number", sesstion_Id)
                set_Correaction_Comment_Text("")
                set_Comment_Update_Bool(false)
                set_Correct_Post("")
                set_Bool_Update(false)
            }}>댓글 달기</button>
            <button className="buttoncommentview" onClick={()=> {
                post_Boolean(menu2.id)
                if(menu2.commentBool === true && comment_Bool_Number === 1) {
                    set_Comment_Bool_Number(0)
                    menu2.commentBool = false
                }
                
                // set_Comment_Toggle3(!comment_Toggle3)
                
            }}>댓글</button>
            {menu2.comment && menu2.comment.map((menu3) => {
                
                return (
                <>
                <PostComment display={menu2.commentBool}>
                
                <ul className="postli">
                    <li>{menu3.commentPost}</li>
                </ul>
                
                <button className="buttoncommentdelete" onClick={() => {
                    console.log(menu2.comment)
                    let menu4 =menu2.comment.filter((menu4) => menu4.commentId !== menu3.commentId)
                    menu2.comment = menu4
                    set_Post_Comment(!post_comment)
                    set_Comment_Update_Bool(false)
                }}>댓글삭제</button>
                
                <button className="buttoncommentupdate" onClick={() => {
                    let sesstion_Id : string= String(menu3.commentId)
                    sessionStorage.setItem("comment_Number", sesstion_Id)
                    set_Comment_Update_Bool(!comment_Update_Bool)
                    set_Correct_Post("")
                    set_Bool_Update(false)
                    set_Comment_Input_Text("")
                    set_Comment_Toggle2(false)
                }}>댓글 수정</button>
                </PostComment>
                </>
                )
            })}
            </div>
            </div>
            </>
        )
    }
    )}
        <div>
            <Commnet_Toggle display={comment_Update_Bool} >
            
                <input className="commettoggle" type = "text" onChange={correacation_Input_comment} value={correcation_Comment_Text} placeholder="댓글 수정하기"></input>

                <button onClick={() => {
                    post_List&&post_List.map((post) => {
                        post.comment.map((post2) => {
                            let infoId : number = Number(sessionStorage.getItem("comment_Number"))
                            if(post2.commentId === infoId) {
                                post2.commentPost = correcation_Comment_Text
                                set_Correaction_Comment_Text("")
                                set_Comment_Update_Bool(!comment_Update_Bool)
                                set_correct_Refresh(!correct_Refresh);
                                sessionStorage.removeItem("comment_Number")
                            }
                        })
                    })
                }}>수정</button>
                <button onClick={() => {
                    set_Correaction_Comment_Text("")
                    set_Comment_Update_Bool(false)
                }}>취소</button>
            </Commnet_Toggle>
            
            
            <PostUpdateBox display={bool_Update}>
                <input className="postupdateBox" type="text" value={correct_Post} onChange={correaction_Input} placeholder="게시물 수정"></input>
                <button onClick={() => {
                    post_List&&post_List.map((post) => {
                        
                        const post_Update_Fuuction = (text : number) => {
                            
                            if(post.id === text) {
                                post.post = correct_Post
                                set_Correct_Post("")
                                set_correct_Refresh(!correct_Refresh);
                                set_Bool_Update(!bool_Update)
                            }    
                        }
                        let infoId : number = Number(sessionStorage.getItem("post_number"))
                       post_Update_Fuuction(infoId)
                    })
                    
                }}>수정</button>
                <button onClick={() => {
                    set_Correct_Post("")
                    set_Bool_Update(false)
                }}>취소</button>
            </PostUpdateBox>

            <Commnet_Toggle2 display ={comment_Toggle2}>
                <input className="commentToggle2" type="text" onChange={comment_Input} value={comment_Input_Text} placeholder="댓글달기"></input>
                <button onClick={() => {
                    post_List&&post_List.map((post)=> {
                        let infoId : number = Number(sessionStorage.getItem("post_Comment_number"))
                        if(post.id === infoId) {
                            let comment_Post = post.comment.concat({commentId : comment_Number ,commentPost : comment_Input_Text})
                            post.comment = comment_Post
                            set_Post_Comment(!post_comment)
                            set_Comment_Number(comment_Number+1)
                            set_Comment_Input_Text("")
                            set_Comment_Toggle2(false)
                        }
                    })
                }}>확인</button>
                <button onClick={() => {
                    set_Comment_Input_Text("")
                    set_Comment_Toggle2(false)
                }}>취소</button>
            </Commnet_Toggle2>

            
            
           
        </div>
    </>)
}

export default Page2

export interface displaycolor {
    display : boolean
}
const PostComment = styled.div<displaycolor>`

    display : ${(props) => (props.display ? "block" : "none")}
`
const PostUpdateBox = styled.div<displaycolor>`
    margin-left: 25%;
    margin-top : 10px;
    display : ${(props) => (props.display ? "block" : "none")}
`

const Commnet_Toggle = styled.div<displaycolor>`
    margin-left: 25%;
    margin-top : 10px;
    display : ${(props) => (props.display ? "block" : "none")}
`   
const Commnet_Toggle2 = styled.div<displaycolor>`
    margin-left: 25%;
    margin-top : 10px;
    display : ${(props) => (props.display ? "block" : "none")}
`