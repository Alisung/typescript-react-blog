import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './AuthStyle.css';
import Headers from '../Header/Headers';

const Signup: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSignup = () => {
        if (username.trim() === '' || password.trim() === '') {
            alert('아이디와 비밀번호를 입력해주세요');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('비밀번호가 일치하지 않습니다');
            return;
        }

        const success = signup(username, password);
        if (success) {
            alert('회원가입이 완료되었습니다');
            navigate('/login');
        } else {
            alert('이미 존재하는 아이디입니다');
        }
    };

    return (
        <>
        <Headers />
        <div className="auth-container">
            <div className="auth-box">
                <h2>회원가입</h2>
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
                <div className="auth-input-group">
                    <input
                        type="password"
                        placeholder="비밀번호 확인"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="auth-input"
                    />
                </div>
                <div className="auth-buttons-container">
                    <button onClick={handleSignup} className="auth-button">
                        회원가입
                    </button>
                </div>
                <p className="auth-link">
                    이미 계정이 있으신가요? <Link to="/login">로그인</Link>
                </p>
            </div>
        </div>
        </>
    );
};

export default Signup;
