import { useState } from 'react'
import { Box, Button, Stack, Typography, TextField } from '@mui/material';
import MyBackground from "../assets/bg-sidebar-desktop.svg";
import { object, string } from 'yup';
import useFormData from "../store/formStore";

// 各頁面
import SelectYourPlan from "./SelectYourPlan";
import PersonalInfo from "./PersonalInfo";
import PickAddOns from "./PickAddOns";
import FinishingUp from "./FinishingUp";
import ThankYou from "./ThankYou";

function MultiStepForm() {
    const [formStatus, setFormStatus] = useState(4);
    const formData = useFormData(state => state.formData);
    const setErrors = useFormData(state => state.setErrors);

    // 驗證規則
    const personalInfoSchema = object().shape({
        name: string().required('Name is required'),
        email: string().email('Invalid email').required('Email is required'),
        phone: string().required('Phone number is required'),
    });

    const stepActive = {
        width: "35px",
        aspectRatio: '1/1',
        border: 0,
        borderRadius: "50%",
        bgcolor: "secondary.main",
        color: "text.main"
    };
    const stepInactive = {
        width: "35px",
        aspectRatio: '1/1',
        border: 1,
        borderRadius: "50%",
        color: "white"
    };

    const handleNextStep = () => {
        if (formStatus === 1) {
            try {
                personalInfoSchema.validateSync(formData, { abortEarly: false })
                setFormStatus(prev => prev + 1)
            } catch (errors) {
                console.log('驗證失敗', errors.inner);
                // 拆開錯誤訊息
                const errorsMessage = {};
                errors.inner.forEach(err => {
                    errorsMessage[err.path] = err.message
                })
                setErrors(errorsMessage)
            }
        } else {
            setErrors('')
            setFormStatus(prev => prev + 1)
        }
    }

    const handlePrevStep = () => {
        setFormStatus(prev => prev - 1);
    }

    return (
        <Stack
            direction={{
                xs: "column",
                md: "row"
            }}
            alignItems={"center"}
            maxWidth={1440}
            height={'100vh'}
            paddingY={{ xs: 0, md: 10 }}
            paddingX={{ xs: 0, md: 25 }}
            bgcolor={'background.main'}
        >
            <Stack
                width={'100%'}
                height={{ xs: '100%', md: 600 }}
                direction={{ xs: "column", md: "row" }}
                alignItems={"center"}
                spacing={12}
                padding={{ xs: 0, md: 2 }}
                sx={{
                    border: 0,
                    bgcolor: { xs: 'background.secondary', md: "#ffffff" },
                    borderRadius: 3,
                    boxShadow: 2,
                    position: 'relative',
                    boxSizing: 'border-box'
                }}
            >
                {/* 頁面狀態 */}
                <Stack
                    width={{ xs: "100%", md: '30%' }}
                    height={"100%"}
                    sx={{
                        border: 0,
                        position: "relative",
                        boxSizing: "border-box"
                    }}
                >
                    {/* 背景圖片 */}
                    <Box component={'img'}
                        src={MyBackground}
                        width={'100%'}
                        height={{ xs: 170, md: "100%" }}
                        sx={{
                            border: 0,
                            borderRadius: { xs: 0, md: 3 },
                            position: 'absolute',
                            zIndex: 1,
                            objectFit: 'cover',
                            backgroundSize: '20% 20%',
                            objectPosition: { xs: '50% 85%', md: '50% 100%' }
                        }}
                    />

                    {/* 頁面狀態 */}
                    <Stack
                        direction={{ xs: "row", md: "column" }}
                        justifyContent={{ xs: "center", md: "start" }}
                        alignItems={{ xs: "start", md: "start" }}
                        width={{ xs: '100%', md: "100%" }}
                        spacing={{ xs: 2, md: 5 }}
                        paddingX={3}
                        paddingY={3}
                        sx={{
                            zIndex: 2,
                            border: 0,
                        }}>
                        {/* Step-1 */}
                        <Stack direction={'row'} alignItems={'center'} spacing={2}>
                            {/* 數字 */}
                            <Box
                                width={35}
                                sx={{
                                    aspectRatio: '1/1',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    ...(formStatus === 1 ? stepActive : stepInactive),
                                }}
                            >
                                <Typography fontWeight={700} color='inherit' >1</Typography>
                            </Box>

                            {/* 文字 */}
                            <Stack
                                direction={'column'}
                                justifyContent={'start'}
                                alignItems={'start'}
                                sx={{
                                    border: 0,
                                    display: { xs: "none", md: "block" }
                                }}
                            >
                                <Typography fontSize={12} color="text.secondary" fontWeight={400}> STEP 1</Typography>
                                <Typography fontSize={14} color="white" fontWeight={700} letterSpacing={1}>YOUR INFO</Typography>
                            </Stack>
                        </Stack>

                        {/* Step-2 */}
                        <Stack direction={'row'} alignItems={'center'} spacing={2}>
                            {/* 數字 */}
                            <Box
                                width={35}
                                sx={{
                                    aspectRatio: '1/1',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    ...(formStatus === 2 ? stepActive : stepInactive),
                                }}
                            >
                                <Typography fontWeight={700} color='inherit' >2</Typography>
                            </Box>

                            {/* 文字 */}
                            <Stack direction={'column'}
                                justifyContent={'start'}
                                alignItems={'start'}
                                sx={{
                                    border: 0,
                                    display: { xs: "none", md: "block" }
                                }}
                            >
                                <Typography fontSize={12} color="text.secondary" fontWeight={400}>STEP 2</Typography>
                                <Typography fontSize={14} color="white" fontWeight={700} letterSpacing={1}>SELECT PLAN</Typography>
                            </Stack>
                        </Stack>

                        {/* Step-3 */}
                        <Stack direction={'row'} alignItems={'center'} spacing={2}>
                            {/* 數字 */}
                            <Box
                                width={35}
                                sx={{
                                    aspectRatio: '1/1',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    ...(formStatus === 3 ? stepActive : stepInactive),
                                }}
                            >
                                <Typography fontWeight={700} color='inherit' >3</Typography>
                            </Box>

                            {/* 文字 */}
                            <Stack direction={'column'}
                                justifyContent={'start'}
                                alignItems={'start'}
                                sx={{
                                    border: 0,
                                    display: { xs: "none", md: "block" }
                                }}
                            >
                                <Typography fontSize={12} color="text.secondary" fontWeight={400}>
                                    STEP 3
                                </Typography>
                                <Typography fontSize={14} color="white" fontWeight={700} letterSpacing={1}>
                                    ADD-ONS
                                </Typography>
                            </Stack>
                        </Stack>

                        {/* Step-4 */}
                        <Stack direction={'row'} alignItems={'center'} spacing={2}>
                            {/* 數字 */}
                            <Box
                                width={35}
                                sx={{
                                    aspectRatio: '1/1',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    ...(formStatus === 4 ? stepActive : stepInactive),
                                }}
                            >
                                <Typography fontWeight={700} color='inherit' >4</Typography>
                            </Box>

                            {/* 文字 */}
                            <Stack direction={'column'}
                                justifyContent={'start'}
                                alignItems={'start'}
                                sx={{
                                    border: 0,
                                    display: { xs: "none", md: "block" }
                                }}
                            >
                                <Typography fontSize={12} color="text.secondary" fontWeight={400}>
                                    STEP 4
                                </Typography>
                                <Typography fontSize={14} color="white" fontWeight={700} letterSpacing={1}>
                                    SUMMARY
                                </Typography>
                            </Stack>
                        </Stack>
                    </Stack>
                </Stack>

                {/* 頁面內容 */}
                <Stack
                    direction={'column'}
                    justifyContent={'space-between'}
                    width={{ xs: "90%", md: '70%' }}
                    height={{ xs: 'auto', md: "100%" }}
                    paddingTop={5}
                    paddingBottom={5}
                    paddingRight={{ xs: 0, md: 10 }}
                    paddingX={{ xs: 3, md: 0 }}
                    bgcolor={{ xs: 'paper.main', md: 'paper.main' }}
                    sx={{
                        border: 0,
                        zIndex: 2,
                        position: { xs: "absolute", md: "relative" },
                        boxShadow: { xs: 5, md: 0 },
                        borderRadius: { xs: 3, md: 0 },
                        top: { xs: 20, md: 0 }
                    }}
                >
                    {/* 個人資料 */}
                    {formStatus === 1 && <PersonalInfo />}
                    {formStatus === 2 && <SelectYourPlan />}
                    {formStatus === 3 && <PickAddOns />}
                    {formStatus === 4 && <FinishingUp />}
                    {formStatus === 5 && <ThankYou />}

                    {/* 按鈕 */}
                    {formStatus === 5 || (
                        <Stack
                            width={'100%'}
                            height={'auto'}
                            direction={'row'}
                            justifyContent={formStatus === 1 ? 'end' : 'space-between'}
                            alignItems={'center'}
                            sx={{
                                display: { xs: 'none', md: 'flex' }
                            }}
                        >
                            {/* 上一頁 */}
                            {formStatus > 1 && (
                                <Button
                                    variant='none'
                                    onClick={handlePrevStep}
                                    sx={{
                                        fontWeight: 700,
                                        color: 'text.secondary'
                                    }}
                                >
                                    Go Back
                                </Button>
                            )}
                            {/* 下一頁 */}
                            <Button
                                variant='contained'
                                onClick={handleNextStep}
                                sx={{ bgcolor: 'text.main' }}
                            >
                                Next Step
                            </Button>
                        </Stack>
                    )}
                </Stack>

                {/* Mobile按鈕 */}
                {formStatus === 5 || (
                    <Stack
                        direction={'row'}
                        justifyContent={formStatus === 1 ? 'end' : 'space-between'}
                        alignItems={'center'}
                        paddingY={2}
                        paddingX={2}
                        spacing={2}
                        width={'100%'}
                        height={'auto'}
                        sx={{
                            bottom: 0,
                            border: 0,
                            display: { xs: 'flex', md: 'none' },
                            bgcolor: 'paper.main'
                        }}
                    >
                        {/* 上一頁 */}
                        {formStatus === 1 || (
                            <Button
                                onClick={handlePrevStep}
                                variant='outlined'
                            >
                                Go Back
                            </Button>
                        )}

                        {/* 下一頁 */}
                        <Button
                            variant='contained'
                            onClick={handleNextStep}
                            sx={{
                                bgcolor: formStatus === 4 ? 'primary' : 'text.main'
                            }}
                        >
                            {
                                formStatus === 4
                                    ? 'Confirm'
                                    : 'Next Step'
                            }
                        </Button>
                    </Stack>
                )}
            </Stack >
        </Stack >
    )
}

export default MultiStepForm