import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userAPI } from '../utils/api';

const Login = () => {
    const [userid, setUserid] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!userid || !password) {
            alert('아이디와 비밀번호를 모두 입력해주세요.');
            return;
        }

        setLoading(true);

        try {
            const data = await userAPI.login(userid.toLowerCase(), password);

            // Save to sessionStorage
            sessionStorage.setItem(
                'currentUser',
                JSON.stringify({
                    userid: data.user.username,
                    name: data.user.name,
                })
            );

            alert('로그인 성공!');
            navigate('/');
        } catch (error) {
            console.error('Login Error:', error);
            alert('로그인에 실패했습니다: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="main-container">
            <div
                className="paper-sheet"
                style={{ minHeight: 'auto', maxWidth: '400px', paddingBottom: '5rem' }}
            >
                <div className="paper-header">
                    <h2>Login</h2>
                    <p className="cheer-text">Welcome back!</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <section className="input-section" style={{ border: 'none' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ textAlign: 'left' }}>
                                <label
                                    htmlFor="userid"
                                    style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    아이디
                                </label>
                                <input
                                    type="text"
                                    id="userid"
                                    placeholder="아이디를 입력하세요"
                                    autoComplete="username"
                                    value={userid}
                                    onChange={(e) => setUserid(e.target.value)}
                                    required
                                />
                            </div>

                            <div style={{ textAlign: 'left' }}>
                                <label
                                    htmlFor="password"
                                    style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    비밀번호
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="비밀번호를 입력하세요"
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <button
                                    type="submit"
                                    className="btn-doodle"
                                    style={{ width: '100%' }}
                                    disabled={loading}
                                >
                                    {loading ? '로그인 중...' : '로그인'}
                                </button>
                            </div>
                        </div>
                    </section>
                </form>

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <Link
                        to="/signup"
                        style={{
                            color: '#666',
                            fontFamily: 'var(--font-hand)',
                            textDecoration: 'none',
                        }}
                    >
                        계정이 없으신가요? 회원가입
                    </Link>
                </div>

                <div className="doodles-footer" style={{ marginTop: '2rem' }}>
                    <div className="cat-doodle">(=^.^=)</div>
                    <div className="blocks-doodle">★ ★ ★</div>
                </div>
            </div>
        </div>
    );
};

export default Login;
