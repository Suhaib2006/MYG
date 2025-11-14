import React, { useState,useRef } from 'react'
import './Auth.css'
function Auth({ setRegister }) {
    const [Otpbox, setOtpbox] = useState(false)
    const [Otp, setOtp] = useState()

    const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

    const handleChange = (e, index) => {
        const value = e.target.value;

        // Only allow digits
        if (!/^\d?$/.test(value)) return;

        // Move to next box automatically when one number entered
        if (value.length === 1 && index < inputRefs.length - 1) {
            inputRefs[index + 1].current.focus();
        }
    };

    return (
        <div className='Auth'>
            <div className="Form">
                <div className="Head">
                    <h3>Sign in</h3>
                    <svg onClick={() => setRegister(false)} xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-x" viewBox="0 0 16 16">
                        <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
                    </svg>
                </div>

                <h6>Login or register to continue</h6>
                <p>Phone</p>
                <form className="form">
                    <div className="Phone_no row">
                        <div className="col-4 d-flex">
                            <div className="indian_flag"></div>
                            +91
                        </div>
                        <div className="col-8 input_phone_no">
                            <input type="number" value={Otp} onChange={(e) => !Otpbox && setOtp(e.target.value)} />
                        </div>
                    </div>
                    {
                        Otpbox &&
                        <>
                            <p>code sent to your phone number.</p>
                            <h6>Enter the code</h6>
                            <div className="row">
                                {inputRefs.map((ref, index) => (
                                    <div className="col-3 p-2">
                                        <div className="Otp_Dig">
                                            <input
                                                type="number"
                                                maxlength="1"
                                                key={index}
                                                ref={ref}
                                                maxLength="1"
                                                onChange={(e) => handleChange(e, index)} />
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </>
                    }
                    <p className='mt-5'>By continuing, you agree to myG's Terms of Use and Privacy Policy</p>
                    <button type='submit' className='mt-1 btn col-12 bg-primary ' style={{ color: 'white' }}
                        onClick={(e) => {
                            e.preventDefault()
                            if (Otp.toString().length == 10) {
                                setOtpbox(true)
                            } else {
                                alert('number long')
                            }
                        }}>
                        <label className='fw-bold' >{Otpbox ? 'Submit' : 'Get The Code'}</label>
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Auth