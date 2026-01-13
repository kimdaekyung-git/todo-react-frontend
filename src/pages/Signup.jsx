import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userAPI } from '../utils/api';

const Signup = () => {
    const [name, setName] = useState('');
    const [userid, setUserid] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !userid || !password || !confirmPassword) {
            alert('모든 필드를 입력해주세요.');
            return;
        }

        if (password !== confirmPassword) {
            alert('비밀번호가 일치하지 않습니다.');
            return;
        }

        if (password.length < 6) {
            alert('비밀번호는 최소 6자 이상이어야 합니다.');
            return;
        }

        setLoading(true);

        try {
            await userAPI.register(name, userid.toLowerCase(), password);
            alert('회원가입 성공! 로그인 페이지로 이동합니다.');
            navigate('/login');
        } catch (error) {
            console.error('Signup Error:', error);
            alert('회원가입에 실패했습니다: ' + error.message);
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
                    <h2>회원가입</h2>
                    <p className="cheer-text">함께 해봐요!</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <section className="input-section" style={{ border: 'none' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ textAlign: 'left' }}>
                                <label
                                    htmlFor="signup-name"
                                    style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    이름
                                </label>
                                <input
                                    type="text"
                                    id="signup-name"
                                    placeholder="홍길동"
                                    autoComplete="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div style={{ textAlign: 'left' }}>
                                <label
                                    htmlFor="signup-userid"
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
                                    id="signup-userid"
                                    placeholder="영문, 숫자 조합"
                                    autoComplete="username"
                                    value={userid}
                                    onChange={(e) => setUserid(e.target.value)}
                                    required
                                    minLength="4"
                                />
                            </div>

                            <div style={{ textAlign: 'left' }}>
                                <label
                                    htmlFor="signup-password"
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
                                    id="signup-password"
                                    placeholder="최소 6자"
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    minLength="6"
                                />
                            </div>

                            <div style={{ textAlign: 'left' }}>
                                <label
                                    htmlFor="signup-confirm-password"
                                    style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    비밀번호 확인
                                </label>
                                <input
                                    type="password"
                                    id="signup-confirm-password"
                                    placeholder="비밀번호 재입력"
                                    autoComplete="new-password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    minLength="6"
                                />
                            </div>

                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <button
                                    type="submit"
                                    className="btn-doodle"
                                    style={{ width: '100%' }}
                                    disabled={loading}
                                >
                                    {loading ? '처리 중...' : '회원가입'}
                                </button>
                            </div>
                        </div>
                    </section>
                </form>

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <Link
                        to="/login"
                        style={{
                            color: '#666',
                            fontFamily: 'var(--font-hand)',
                            textDecoration: 'none',
                        }}
                    >
                        이미 계정이 있으신가요? 로그인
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

export default Signup;
