import { Link } from "react-router-dom";
import "./HeaderStyle.css"
import { useState } from "react";
import styled from "styled-components";
import { useAuth } from "../context/AuthContext";

const Headers : React.FC = () => {
    const { isLoggedIn, currentUser, logout } = useAuth();

    const [Background_Number,Set_Background_Number] = useState("white")
    const [Background_Coler,setBackground_Coler] = useState(true)
    const [Background_TextColer, setBackground_TextColer] = useState("black")
    const [dark_white_Mode, set_dark_White_Mode] = useState("다크모드")

    function dark_Mode  () {
        if(Background_Coler === true) {
            Set_Background_Number("black")
            setBackground_TextColer("white")
            setBackground_Coler(false)
            set_dark_White_Mode("화이트모드")

        } else if(Background_Coler === false) {
            Set_Background_Number("white")
            setBackground_TextColer("black")
            setBackground_Coler(true)
            set_dark_White_Mode("다크모드")

        }
    }

    function backColor () {
        return (<>
        <div style={{}}>

        </div>
        </>)
    }

    const handleLogout = () => {
        logout();
    };

    return (
        <>
            <div className="Maindiv">
            <div className="div2">
                <Link to={"/page2/"}><span className="Main2">게시물페이지</span></Link>
            </div>
            <div className="auth-buttons">
                {isLoggedIn ? (
                    <>
                        <span className="user-name">{currentUser}님</span>
                        <span className="auth-text" onClick={handleLogout}>로그아웃</span>
                    </>
                ) : (
                    <>
                        <Link to="/signup"><span className="auth-text">회원가입</span></Link>
                        <Link to="/login"><span className="auth-text">로그인</span></Link>
                    </>
                )}
            </div>
        </div>
        </>
    )
}

export default Headers

// export interface displaycolor {
//     display : boolean
// }
// const UpdateIdbox = styled.div<displaycolor>`

//     background-color : ${(props) => (props.display ? "white" : "black")}
//     weight : 100%,
//     height : 100%
// `