'use client';

import React, { useState } from 'react';

import SendMailForm from './send-mail-form';
import ResetPasswordForm from './reset-password-form';

const ForgotPasswordForm = () => {
    const [step, setStep] = useState<number>(0);
    const [idOtp, setIdOtp] = useState<string>("");

    return (
        <React.Fragment>
            {step == 0 && <SendMailForm onChangeStep={(idOtp) => {
                setIdOtp(idOtp)
                setStep(1);
            }} />}
            {step == 1 && <ResetPasswordForm idOtp={idOtp} />}
        </React.Fragment>
    )
}

export default ForgotPasswordForm;
