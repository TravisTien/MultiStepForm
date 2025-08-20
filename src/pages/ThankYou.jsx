import React, { useEffect, useState } from 'react'
import { Box, Stack, Typography, Button } from '@mui/material'
import iconThankYou from "../assets/icon-thank-you.svg";

function ThankYou() {
    return (
        <Stack
            direction={'column'}
            justifyContent={'center'}
            alignItems={'center'}
            width={'100%'}
            height={'100%'}
        >
            <img src={iconThankYou} alt="" />
            {/* 標題 */}
            <Typography
                marginTop={5}
                variant="h2"
                color="text.main"
                fontWeight={700}
                fontSize={36}
                marginBottom={1}
                align='center'
            >
                Thank you!!
            </Typography>

            {/* 副標題 */}
            <Typography
                marginTop={2}
                variant="h2"
                color="text.secondary"
                fontWeight={500}
                fontSize={16}
                letterSpacing={1}
                align='center'
                width={'70%'}
                flexWrap={'wrap'}
            >
                Thanks for confirming your subscription! We hope you have fun using our platform.
            </Typography>
        </Stack >
    )
}

export default ThankYou