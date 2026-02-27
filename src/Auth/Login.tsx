import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './AuthStyle.css';
import Headers from '../Header/Headers';

const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        if (username.trim() === '' || password.trim() === '') {
            alert('아이디와 비밀번호를 입력해주세요');
            return;
        }
        
        const success = login(username, password);
        if (success) {
            navigate('/page2/');
        } else {
            alert('정보가없습니다');
        }
    };

    return (
        <>
        <Headers />
        <div className="auth-container">
            <div className="auth-box">
                <h2>로그인</h2>
                <div className="auth-input-group">
                    <input
                        type="text"
                        placeholder="아이디"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="auth-input"
                    />
                </div>
                <div className="auth-input-group">
                    <input
                        type="password"
                        placeholder="비밀번호"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="auth-input"
                    />
                </div>
                <div className="auth-buttons-container">
                    <button onClick={handleLogin} className="auth-button">
                        로그인
                    </button>
                </div>
                <p className="auth-link">
                    계정이 없으신가요? <Link to="/signup">회원가입</Link>
                </p>
            </div>
        </div>
        </>
    );
};

export default Login;
